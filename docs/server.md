# Server version – Files and Folders without a window

> For a NAS or a home server (Docker, Unraid): the file manager runs on the server, you use it in the browser.
> Unraid step by step: [`unraid.md`](unraid.md) ([Deutsch](de/unraid.md)). Design (German):
> `prompts/done/089-unraid-server.design.md`.

The same Rust core and the same Angular frontend as in the desktop app; only the way between them is HTTP instead of
Tauri IPC. One container, one process, no WebKit.

```
Browser                                    Container ghcr.io/krocon/files-and-folders
┌─────────────────────────────┐  HTTP     ┌────────────────────────────────────────────────┐
│ Angular frontend            │ ────────▶ │ files-and-folders-server (Rust, axum)          │
│  POST api/<command>         │           │  guard    host · origin · password             │
│  GET  api/events  (stream)  │ ◀──────── │  api      commands, positive list              │
│  <img> thumb/…, preview/…   │           │  access   locked folders, in the core (fnf_lib)│
└─────────────────────────────┘           └──────┬────────────────────────┬────────────────┘
                                      /config    │             /data/mnt  │  (/mnt is a link to it)
                                      settings, thumbnails     the server's /mnt: shares, disks
```

## Quick start

```bash
docker run -d --name files-and-folders -p 8090:8080 \
  -e FNF_PASSWORD='a long password' \
  -v /mnt:/data/mnt:rw,slave \
  -v /mnt/user/appdata/files-and-folders:/config \
  ghcr.io/krocon/files-and-folders:latest
```

Then open `http://<server>:8090`. With Compose: [`docker/docker-compose.yml`](../docker/docker-compose.yml).

The rules below are made for Unraid's `/mnt` (`user`, `disk1`, `cache`, `disks`, `remotes`). On another NAS, map the
folder that holds your shares to `/data/mnt/user`; every folder in it then counts as a share.

## Which folders exist

| Level | Folders | Effect |
|---|---|---|
| **locked for good** | everything outside `/mnt`, the server's own config folder | cannot be unlocked |
| **locked** | `/mnt/user/system` (`docker.img`, `libvirt.img`) | unlocked with `FNF_SHOW` |
| **locked by you** | every folder (or file) in `FNF_EXCLUDE`. A share and the folder of the same name on a disk or pool are the same files: naming one locks all | |
| **hidden** | single disks and pools (`/mnt/disk1`, `/mnt/cache`, `/mnt/user0`) | shown with `FNF_SHOW_DISKS=yes` |
| **fixed** | `/mnt` and what lies directly in it (`/mnt/user`, `/mnt/disks`) | never renamed, moved or deleted, nothing new is created there |
| **protected** | every share, every disk below `/mnt/disks` and `/mnt/remotes`, the first level in `appdata` and `domains` | renaming, moving and deleting ask a second time |

*Locked* means: not in any list, not reachable by typing the path or through a symbolic link, neither source nor target
of a job; searches, disk usage and recursive copies leave it out. A folder that contains a locked one cannot be renamed,
moved or deleted.

What the server cannot know: `/mnt/disks`, `/mnt/remotes` and `/mnt/addons` are drives of their own to it. If one of them
shows this server's own shares again (an SMB mount of the server on itself), locks do not hold there. Lock that mount
as well.

**Disks and user shares are never mixed.** With `FNF_SHOW_DISKS=yes` the server still refuses every job that touches a
disk or pool *and* `/mnt/user`: on Unraid, copying between the two can destroy the file.

**Deleting** moves to `<share>/.Recycle.Bin/<path in the share>` – the folder Unraid's plug-in “Recycle Bin” uses. The
server only renames, never copies and never replaces; if that is not possible it says so, and deleting for good stays a
decision of its own. The server never empties the folder: show hidden files (`Ctrl+H`, on a Mac `⌘⇧.`) and delete it, or
let the plug-in do it.

## Settings (environment variables)

| Variable | Default in the image | Meaning |
|---|---|---|
| `FNF_PASSWORD` | – | **required**; HTTP Basic, any user name |
| `FNF_EXCLUDE` | – | further locked folders, separated by commas: `/mnt/user/Backup, /mnt/user/Private`. An entry that does not exist is named in the log; one that differs only in upper and lower case ends the start |
| `FNF_SHOW` | – | unlocks a folder that is locked by default: `/mnt/user/system` |
| `FNF_SHOW_DISKS` | `no` | `yes` = show single disks and pools |
| `FNF_ALLOWED_HOSTS` | – | further host names the server answers to, e.g. the domain of a reverse proxy; `*` = any |
| `FNF_ROOT` | `yes` | `no` = only what `PUID:PGID` may read and write |
| `PUID` / `PGID` | `99` / `100` | user and group new files belong to (Unraid: `nobody:users`) |
| `UMASK` | `000` | permissions of new files; `000` = everybody can change them over SMB, as usual on Unraid |
| `FNF_PORT` / `FNF_BIND` | `8080` / `0.0.0.0` | port and address inside the container |
| `FNF_CONFIG_DIR`, `FNF_DATA_DIR`, `FNF_WEB_DIR` | `/config`, `/data`, `/app/web` | folders in the container |

A wrong value ends the start with a message in the log (`docker logs files-and-folders`).

### Rights

The server does not run as root. It runs as `PUID:PGID` and keeps three of root's rights: read and write past the file
permissions, change permissions and times of files of others, and keep the owner of a file that moves to another disk
(`DAC_OVERRIDE`, `FOWNER`, `CHOWN`). So it can work with files of every owner, and what it creates belongs to
`nobody:users`. The start hands `/config` – and only that – to `PUID:PGID`; nothing below `/data` is touched. No
`--privileged`, no Docker socket.

## Access and security

**Whoever knows the password can change and delete every file in your shares.** Use a long password of its own, keep the
server in your own network, and from outside use a VPN or a reverse proxy with HTTPS (HTTP Basic sends the password with
every request).

- After five wrong passwords in a row an address has to wait, longer each time, up to a minute. Behind a proxy all
  visitors count as one address.
- The server answers only to IP addresses, `localhost`, names without a dot (`tower`), `*.local`, `*.lan`, `*.home`,
  `*.home.arpa`, `*.internal` and the names in `FNF_ALLOWED_HOSTS`; otherwise `403` with the missing name.
- It takes commands only from its own pages. Strict Content Security Policy, no CORS.
- The log names the start, the folders of the settings and warnings – never file names, paths of your files or passwords.

Reverse proxy (Nginx Proxy Manager, SWAG): scheme `http`, port `8090`, pass the `Host` header on, set
`FNF_ALLOWED_HOSTS=files.example.com`. Running below a sub-path (`example.com/files/`) is not supported.

## Different in the browser

| Desktop | Browser |
|---|---|
| Enter opens a file with its program | Enter downloads it; `F3` views it in the app |
| `Ctrl+F4` edits a text file in a window of its own | `F4`, in a browser tab of its own (allow pop-ups for the page if the browser blocks it). A file somebody else saved meanwhile – also in another browser – is not overwritten without asking; owner and permissions stay. Closing the tab with unsaved text asks. Without HTTPS the browser gives a page no clipboard: `Ctrl+C` and `Ctrl+X` copy nothing there – and `Ctrl+X` still removes the text (`Ctrl+Z` brings it back) |
| tabs and folder memory are saved | saved in the browser – each device and each browser tab has its own, favourites are common to the tabs of a browser |
| settings, colour schemes, shortcuts, buttons | on the server – the same for everybody. Another open page shows a change after a reload; shortcuts, colour schemes, buttons, file types and templates changed in two pages at once: the second one is told to reload first |
| one window | several browsers see the same tasks; a conflict question appears in all, the first answer counts |
| jobs end with the app | jobs go on when the browser is closed |
| – | a tab in the background looks for news only now and then. Six windows side by side, all visible, are too many for a browser without HTTPS (its limit of connections); a reverse proxy with HTTP/2 lifts it |
| `Ctrl+T`, `Ctrl+W`, `Ctrl+Tab` belong to the app | the browser keeps them: `Alt+T`, `Alt+W`, `Alt+PageUp`/`PageDown`; quick view `Alt+Q`, palette also `Alt+P` |
| index for the Command Palette | off by default, it would wake up the disks (switch it on in the settings) |

**Not in the browser version:** shell line, terminal, external programs, starter menu, double-click actions, servers
(FTP/SFTP), download from URLs, ExifTool, Mole, the MCP interface, the colour editor in its own window, update check
(Unraid does that), user accounts, a layout for phones, **uploading files from your computer**.

## Without Docker

```bash
pnpm install && pnpm build:web                                          # dist/web/browser
cargo build --release --manifest-path src-tauri/Cargo.toml -p files-and-folders-server
FNF_PASSWORD='a long password' FNF_CONFIG_DIR="$HOME/.config/fnf-server" \
FNF_DATA_DIR=/srv/data FNF_WEB_DIR="$PWD/dist/web/browser" \
  src-tauri/target/release/files-and-folders-server                     # http://127.0.0.1:8080
```

`FNF_DATA_DIR` must contain `mnt/user`. `--help` names all variables, `--healthcheck` asks the running server.

## Building and checking the image

```bash
docker build -t files-and-folders:dev .
docker/smoke-test.sh files-and-folders:dev    # rights, locked folders, trash, password, restart, stop
pnpm build:web && cargo build --manifest-path src-tauri/Cargo.toml -p files-and-folders-server
pnpm server:e2e --chrome                      # the real pages in two browsers
```

The workflow **Docker** builds and checks the image for amd64 and arm64 in pull requests and pushes it only when a
release is published ([`release.md`](release.md)).

## Interface

`POST /api/<command>` with the arguments as JSON and the header `x-fnf-request: 1` – the names of the Tauri commands.
Events (jobs, changed folders) come in one stream per page, `GET /api/events?client=<id>&after=<number>`; after an
interruption it goes on where it stopped. Images and downloads have tokens, never paths. `GET /api/health` needs no
password. The interface belongs to the frontend and may change with every version.
