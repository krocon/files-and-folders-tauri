**English** · [Deutsch](de/mcp.md) · [Français](fr/mcp.md) · [Español](es/mcp.md) · [Polski](pl/mcp.md) · [Русский](ru/mcp.md)

# MCP Interface

Files and Folders includes an **MCP server** ([Model Context Protocol](https://modelcontextprotocol.io)): an AI agent
(Claude Desktop, Claude Code, other MCP clients) works with the **running app**. It sees what you see (panels, tabs,
cursor, marked files), uses the app's engines (search, name index, disk usage, duplicates, folder comparison,
checksums), and **proposes** file operations – nothing runs until you confirm it in the app's regular dialog.

> An MCP client cannot do anything a user with mouse and keyboard could not also do – and cannot change any file
> without confirmation in the window.

Design, decisions and threat model: [`prompts/done/071-mcp-schnittstelle.design.md`](../prompts/done/071-mcp-schnittstelle.design.md).
Status: macOS and Linux. Windows: no transport yet (the setting shows “not available on this platform yet”).

## Switching it on

MCP is **off** until you switch it on: **Settings → MCP (AI agents)**.

| Setting | Default | Meaning |
| --- | --- | --- |
| `mcp.enabled` – Let AI agents work with this app (MCP) | off | Off: nothing listens, the socket does not exist. On: local clients can connect. |
| `mcp.allowContent` – Allow file contents | off | `read_text` and content search. Off: names, sizes and dates only. Even when on: never files holding credentials, and nothing from the private part of the home folder (see Security model 7). |
| `mcp.roots` – Folders agents may see | empty = home folder | One folder per line. Anything outside is refused (`out_of_scope`), also through a symlink. A folder inside the private part of home listed here (`~/.config/myproject`) is also open for contents. |
| `mcp.clients` – Clients that are always allowed | empty | Names you answered with “Always allow”. Delete a line to revoke. |

The app must be running. The bridge never launches it.

## Setting up a client

The client starts the **bridge**: the same executable as the app with the `--mcp` argument. It does not open a window,
speaks MCP over stdin/stdout and forwards calls over a local socket to the running app.

Path to the executable:

- macOS: `/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri`
- Linux (deb/rpm): `/usr/bin/files-and-folders-tauri`, AppImage: path of the AppImage file

**Claude Code**

```bash
claude mcp add files-and-folders -- "/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri" --mcp
```

**Claude Desktop** (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "files-and-folders": {
      "command": "/Applications/Files and Folders.app/Contents/MacOS/files-and-folders-tauri",
      "args": ["--mcp"]
    }
  }
}
```

On the first tool call the app prompts in the window: **Deny / Always allow / Allow once**. Allowing only works with a
click (the buttons stay locked for a moment); Esc denies. After each denial the next prompt waits longer (30 s, 1 min,
2 min, 4 min – regardless of the client name); after five denials it stops asking until you switch MCP off and back on.
A connection that was never allowed is disconnected after five minutes. While a client is connected it appears in the
button bar (`⇄ MCP: Claude Code`); clicking it (or the action “MCP: Connections and log…”) shows the connected clients
with “Disconnect” and the call log.

If the app is not running or MCP is off, the bridge answers every call with the error `mcp_disabled` (“Files and
Folders is not running or MCP is switched off …”). Once you start the app or turn MCP on, it reconnects automatically
on the next call – no need to restart the client.

## Tools

Three tiers. **There is no tier 3.**

### Tier 0 – read

| Tool | Purpose |
| --- | --- |
| `get_workspace` | both sides: active side, tabs (kind, title, folder) |
| `get_selection` | folder, cursor entry and marked entries of one side (`side`: `active`/`other`/`left`/`right`) |
| `list_directory` | entries of a folder (`showHidden`, `offset`, `limit`); archives only if open in a tab; servers only if already connected |
| `get_properties` | properties (kind, size, timestamps, permissions, link target, detected format) – no contents |
| `search` | recursive search (name as glob/regex/text, size, time, optional content); `showAsTab` also opens a result tab. File metadata (ExifTool, 083) is not available over MCP, and a search started by a client cannot carry metadata conditions |
| `find_files` | Command Palette name index |
| `disk_usage` | size of a folder, largest subfolders and files |
| `find_duplicates` | groups of identical files (`content`) or similar images (`similarImages`), wasted bytes |
| `compare_folders` | compare two folder trees (`date`/`size`/`content`) |
| `checksum` | compute MD5/SHA-1/SHA-256/SHA-512 – writes nothing |
| `read_text` | beginning of a text file – only with `mcp.allowContent` |
| `list_jobs`, `get_job` | jobs of this client: state, progress, and for read jobs the result |

Long-running tools execute as regular jobs (visible under “Tasks”). A tool waits up to 30 s; after that it returns
`status: "running"` and `jobId`, and `get_job` delivers the result. If the client cancels the call, the job stops.

### Tier 1 – steer the view (visible, changes no file)

`navigate`, `open_tab` (`activate` defaults to off), `set_cursor`, `mark` (`replace`/`add`/`remove`, only entries of
the shown folder), `quick_view` (entry in the active side's folder), `show_results` (result tab with exactly these
paths, on the other side when `side` is omitted), `cancel_job` (only jobs of this connection).

Navigating never opens a file: `navigate` and `open_tab` accept folders only (`not_a_directory` for a file path; the
request never reaches the window). Typing a file path in the path field and opening it (design 079) is tied to the
user pressing Enter in that field – “open” would be tier 3 and does not exist.

These tools change no file – yet they change what your next keystroke acts on. Therefore:

- A client that moves the cursor or changes what a panel shows switches the quick view (Ctrl+Q) from “Metadata” back to
  its content, so that a client never causes ExifTool to run; the metadata pane stays off until you choose it again.
- MCP never steals keyboard focus (no side switch from `show_results`/`open_tab`).
- After every view change by a client, file-modifying actions (F5, F6, F8 …), tools, Enter on a file and Enter in the
  shell line do **nothing for 1.5 s**.
- As long as the marks are still the client's (until you change them) or the cursor/folder is (until you move the
  cursor or click into the panel), the button bar shows “MCP: ‹Client› changed the view”, and Copy, Move and Delete
  confirm **like a proposal**: banner, full list, no Enter – even if “Trash without confirmation” is enabled.

### Tier 2 – propose (you confirm)

`propose_copy`, `propose_move`, `propose_delete`, `propose_rename` (old → new pairs in the Multi Rename dialog,
“List” mode), `propose_mkdir`.

Each of these tools opens the **regular dialog**, prefilled, with the notice “Proposal from ‘…’”. The dialog:

- shows **all** entries (scrollable) with paths, not just a count,
- starts with focus on “Cancel”,
- **never** confirms on Enter – only on click or Ctrl/⌘+Enter,
- stays locked until **no key** has been pressed for 0.8 s (a key you were already about to press resets the timer
  instead of confirming),
- has no shortcut for “Delete permanently” (click only),
- deletes to the trash (even if “delete permanently” is the default in Settings).

The tool replies once the dialog closes: `{ "outcome": "confirmed", "jobId": "…" }` or `{ "outcome": "cancelled" }`.
The operation itself is a normal job with progress, conflict prompts (which you answer), cancellation and – for
renaming – undo.

### Tier 3 – does not exist

No tool for: shell, external tools, starter menu, double-click actions, opening/running files, terminal,
attributes/permissions, archive passwords, connecting to servers, profiles/keychain, settings/shortcuts/colours/buttons,
importing old config, quitting the app, answering conflicts. Calling any such name fails with `Unknown tool` (test
`mcp::tools::tests::tier_3_does_not_exist`).

Still open (not registered): `propose_pack`, `propose_extract`, `propose_dedupe`.

## Error codes

A tool error comes back as `isError: true` with `{ "error": { "code", "message" } }`.

| Code | Meaning |
| --- | --- |
| `mcp_disabled` | app is not running or MCP is off |
| `not_paired` | you denied the client (or did not respond) |
| `busy` | a dialog is open in the app, or another proposal is waiting |
| `timeout` | the proposal remained unanswered for 10 minutes |
| `cancelled` | the client cancelled the call |
| `out_of_scope` | path outside `mcp.roots`, inside the app's folder, or archive not open in a tab |
| `content_not_allowed` | `mcp.allowContent` is off, not a text file, a credential file or inside the private part of the home folder |
| `not_connected` | server path without an existing connection – the app never connects on behalf of an agent |
| `limit_exceeded`, `rate_limited` | limit reached (see below) |
| `invalid_arguments`, `not_available`, `not_found` | arguments do not match schema / window not ready / no job of this client |
| `invalid_path`, `not_found`, `permission_denied`, `not_a_directory`, `invalid_name`, `invalid_pattern` … | same as the app's commands (`FsError` codes). `invalid_name` also for proposed names containing control or invisible characters (bidi, zero-width, variation selectors) |

Operating-system messages are never forwarded (they can leak paths), only the code.

## Limits

| | |
| --- | --- |
| Message | 1 MiB per line |
| Connections | 4 |
| Calls per connection | 4 concurrent, 20 per second (burst 40) |
| Running jobs per connection | 2 |
| Reading responses | A client must read: if the app cannot write for 10 s, it closes the connection |
| Lists | Default 200, maximum 2000 entries – `truncated` indicates there are more |
| Paths per call | 100–2000 depending on tool; a proposal at most 5000 entries |
| `read_text` | Default 64 KiB, maximum 256 KiB |
| Open proposals | one |

## Security model

1. **Off by default.** Without `mcp.enabled` no socket exists; turning it off immediately disconnects all clients.
2. **Local only, you only.** Unix domain socket `…/io.github.krocon.filesandfolders/mcp/fnf.sock` in the app's data
   folder: directory `0700`, socket `0600`, and every connection checks the peer user ID. No network port – a web page
   in the browser or another machine cannot reach it.
3. **Visible pairing.** Prompt on the first call, indicator while connected, call log, “Disconnect”. A client's name
   cannot be verified (it reports its own) – the prompt explicitly says so.
4. **Nothing destructive without the window.** Rust starts only read-only jobs for a client (`search`, `duplicates`,
   `compare`, `diskUsage`, `checksum` in “show only” mode). Everything else is started by the window after your
   confirmation – through the same stores and the same checks (`JobManager::start`) as via keyboard.
5. **Inputs are data.** File names and contents can carry instructions aimed at the agent (prompt injection). The app
   does not rely on the agent ignoring them: protection comes from the tiers, Rust validation and your confirmation.
   Tool descriptions mark names and contents as data; results are JSON; in the UI, names are never inserted as HTML.
6. **Same checks as the UI.** Every path: absolute, no `..`, no NUL, physically (after resolving symlinks) inside an
   allowed root.
7. **Secrets stay hidden.** The app's own folders (settings, `connections.json`, caches) are never visible – not even
   in search hits, comparison rows or disk usage. Everything inspecting **contents** (`read_text`, `checksum`, content
   search, duplicates, content comparison) enforces a path rule:
   - always blocked: `~/.ssh`, `~/.gnupg`, `~/.aws`, `~/.kube`, `~/.docker`, `~/.config/gcloud`, `~/.config/gh`,
     `~/.password-store`, `~/Library/Keychains`, `~/Library/Cookies`, and anywhere `.env*`, `.netrc`, `.npmrc`,
     `.pypirc`, `.git-credentials`;
   - blocked by default: all dotfiles directly in home (`~/.zsh_history`, `~/.claude.json`, `~/.config/…`) and
     `~/Library` – unless you explicitly add a folder there to `mcp.roots`.

   Names, sizes and timestamps of such files remain visible (as in the file list), their contents do not. No tool for
   passwords, profiles or connections. Importing settings never modifies `mcp.*` values.
8. **Bounded.** See “Limits”.
9. **Pathless log.** Tool, time, client, count, result – in memory only, cleared when switched off or on exit.
10. **Dedicated threads.** The server never blocks the window.

**What MCP does not prevent:** A program running under your own user account can impersonate an allowed client.
However, it could already read and modify your files without MCP – via MCP it only additionally sees your selection
and cursor, and still needs your click for every change.

## For developers

- Rust: `src-tauri/src/mcp/` (pure std, no Tauri; overview in `mod.rs`), commands `commands/mcp.rs`.
- Frontend: `src/app/core/mcp/` (API, DTOs, `ProposalService`), `src/app/features/mcp/` (`McpStore`, dialogs).
- Every new tool requires a tier decision; the test `the_list_is_exactly_this` pins the list.
- End-to-end in-process: `cargo test --lib mcp::` (real socket in a temp folder, test client, fake window).
- `FNF_MCP_SOCKET=<path>` relocates the socket: always for the bridge, debug builds only for the app.
- Verify the bridge without the app: `node scripts/mcp-bridge-check.mjs [path-to-binary]`.
