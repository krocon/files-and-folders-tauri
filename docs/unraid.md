**English** · [Deutsch](de/unraid.md)

# Files and Folders on Unraid

Unraid® is a registered trademark of Lime Technology, Inc. This application is not affiliated with, endorsed, or
sponsored by Lime Technology, Inc.

> The file manager as a Docker container: it works on the shares of the server, you use it in the browser. Everything
> about the server itself – locked folders, settings, security: [`server.md`](server.md).
> **Not yet accepted on a real Unraid server** – the checklist at the end shows what is open.

## Install

The template lies in [`krocon/unraid-templates`](https://github.com/krocon/unraid-templates).

1. Put it on the flash drive, in the Unraid terminal:

   ```bash
   wget -O /boot/config/plugins/dockerMan/templates-user/my-files-and-folders.xml https://raw.githubusercontent.com/krocon/unraid-templates/main/templates/files-and-folders.xml
   ```

2. Docker tab → **Add Container** → **Template** → `files-and-folders` below “User templates”.
3. Enter a **Password** – the only field you have to fill in. Take a long one: whoever knows it can change and delete
   every file in your shares.
4. **Apply**, then click the icon → **WebUI**. The browser asks for the password; the user name does not matter.

| Field | In the container | Default | Meaning |
|---|---|---|---|
| WebUI (port) | `8080` | `8090` | port of the interface |
| Password | `FNF_PASSWORD` | – | required |
| Shares (path) | `/data/mnt` | `/mnt` | keep it, with the access mode **Read/Write - Slave** |
| Appdata (path) | `/config` | `/mnt/user/appdata/files-and-folders` | settings and cache |
| Excluded folders | `FNF_EXCLUDE` | – | further folders the app never shows or touches, separated by commas: `/mnt/user/Backup, /mnt/user/Private`. Check afterwards that they are gone from the app – a typo is only named in the log |
| Unlock folders (advanced) | `FNF_SHOW` | – | `/mnt/user/system` |
| Show disks and pools (advanced) | `FNF_SHOW_DISKS` | `no` | `yes` = also `/mnt/disk1`, `/mnt/cache` … |
| Allowed host names (advanced) | `FNF_ALLOWED_HOSTS` | – | names with a dot and domains of a proxy: `tower.fritz.box` |
| Root rights (advanced) | `FNF_ROOT` | `yes` | `no` = only files `PUID:PGID` may change |
| PUID / PGID / UMASK (advanced) | | `99` / `100` / `000` | owner and permissions of new files |

## What it cannot break

- It never sees the system of the server: only `/mnt` is mapped, not `/boot` or `/etc`.
- `/mnt/user/system` (Docker and VM images) and its own appdata folder are locked.
- Single disks and pools are hidden. If you show them, it still refuses to copy between a disk and a user share.
- Whole shares and the folders of your containers in `appdata` ask a second time before they are deleted, moved or
  renamed. Stop a container before you change its files.
- Deleted files go to `.Recycle.Bin` in their share. The plug-in “Recycle Bin” empties it by its rules; without the
  plug-in you do.

It can still delete everything else – that is what a file manager is for. It does not replace a backup.

## When something does not work

| You see | Reason |
|---|---|
| Container stops at once, log: `FNF_PASSWORD is not set` | enter a password |
| `… does not answer to the host name …` | name with a dot: add it to “Allowed host names” |
| “This folder is locked on the server” | locked by default or by `FNF_EXCLUDE` |
| “No connection to the server” | the container is stopped or being updated; the page goes on by itself |
| A disk plugged in later does not show up | access mode of “Shares” must be **Read/Write - Slave**; then restart the container |
| Login refused although the password is right | too many wrong attempts: wait a minute |

The log (Docker tab → icon → **Logs**) names folders of the settings and warnings, never your files.

## Trying a version before its release

`latest` and the version tags appear with a GitHub release. For something newer: Actions → **Docker** → “Run workflow”
with “push” builds the tag `edge`. Or build it yourself and load it on the server:

```bash
docker buildx build --platform linux/amd64 -t files-and-folders:test --load .
docker save files-and-folders:test | gzip > files-and-folders-test.tar.gz      # copy it to a share
docker load < /mnt/user/…/files-and-folders-test.tar.gz                        # on Unraid; Repository: files-and-folders:test
```

## Acceptance on Unraid (open)

With a test share, not with real data:

- [ ] The template shows up with all fields; the container becomes “healthy”; **WebUI** opens the app.
- [ ] `/mnt/user` shows the shares, also exclusive ones (they are links); `system` is missing.
- [ ] Copy, move and rename in the test share; new files belong to `nobody:users` and can be changed over SMB.
- [ ] A deleted file lies in `.Recycle.Bin` of the test share; `/mnt/user` has no new folder.
- [ ] A big copy goes on while the browser is closed and is there again when it is opened.
- [ ] A file added over SMB appears in the list by itself.
- [ ] A USB disk plugged in while the container runs appears below `/mnt/disks`.
- [ ] Opened and left alone, the app wakes up no sleeping disk.
- [ ] Speed: list of a big folder, copy between two shares.
