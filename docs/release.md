**English** · [Deutsch](de/release.md) · [Français](fr/release.md) · [Español](es/release.md) · [Polski](pl/release.md) · [Русский](ru/release.md)

# Release and Distribution

> Portals, package repositories, curated lists and a browser prompt for them: [`distribution.md`](distribution.md).

> Status: Prompt 017 (design: `prompts/done/017-release-distribution.design.md`). **Releases, tags, signing and
> publication only with Marc's explicit approval.** Licence: **MIT** (`LICENSE`, `license` in
> `Cargo.toml`/`package.json`, `bundle.license` in `tauri.conf.json`).

## Version – single source

| File | Version |
|---|---|
| `package.json` | **Source** (`"version"`) |
| `src-tauri/tauri.conf.json` | `"version": "../package.json"` – Tauri reads it from there (app, packages, About) |
| `src-tauri/Cargo.toml`, `src-tauri/server/Cargo.toml`, `Cargo.lock` | Copy, updated by `scripts/version.mjs` |

```bash
pnpm version:set 0.2.0      # writes package.json, Cargo.toml, Cargo.lock (no commit, no tag)
pnpm version:check          # part of `pnpm check` and CI; Rust test `about::tests` checks the same
```

The version is shown in the **About** dialog (action `OPEN_ABOUT_DLG`, Help menu or the native “About …” on macOS)
including build type, platform and Tauri version; “Copy” puts the text into the clipboard for bug reports.

## Release workflow (checklist)

1. `main` is green (CI on all three OSes).
2. `pnpm version:set X.Y.Z`, update version numbers in prose (`README.md`: alt text of the release badge, “Version
   X.Y.Z is available” near the top and under “Installation”; `site/index.html`: twice “Version X.Y.Z” – search with
   `grep -n "Version [0-9]\|Release: v" README.md site/index.html`), `pnpm check`, commit `chore: release X.Y.Z`.
   Before that `pnpm i18n:missing`: texts that are new or changed since the last translation (missing ones appear in
   English); after translating `pnpm i18n:sr-latn` and `pnpm i18n:done`.
3. Release notes: `pnpm release:notes` (Conventional Commits since the last tag, grouped: Breaking, Features, Fixes,
   Performance, Docs; `chore`/`test`/`ci` omitted).
4. Push tag `vX.Y.Z` **or** Actions → Release → Run workflow. The workflow creates a **draft**.
5. Install and launch packages from the draft on one machine per OS family (see “Verification”), paste the notes and
   publish the draft.
6. Publishing starts the workflow **Docker**: the image of the server version for amd64 and arm64, checked with
   `docker/smoke-test.sh`, tags `X.Y.Z`, `X.Y`, `X` and `latest` at `ghcr.io/krocon/files-and-folders`. The **first**
   push creates the package as private: GitHub → Packages → files-and-folders → Package settings → *Change visibility*
   → Public, once. Trying it before a release: Actions → Docker → Run workflow with “push” → tag `edge`.
   The Unraid template lies in [`krocon/unraid-templates`](https://github.com/krocon/unraid-templates) and always points
   to `latest`.

## Packages per OS (`tauri.conf.json` → `bundle`)

| OS | Packages | Settings |
|---|---|---|
| macOS | `.app`, `.dmg` (universal: Apple Silicon + Intel) | `minimumSystemVersion` **12.0** (WKWebView ≥ Safari 17 for Angular 22), `hardenedRuntime`, category `Utility` (→ `public.app-category.utilities`), DMG window 660×400 |
| Windows | `.msi` (WiX), `-setup.exe` (NSIS) | NSIS `installMode: currentUser` (no admin rights), languages English/German; WebView2 via bootstrapper; fixed WiX `upgradeCode` (updates replace the old version); SHA-256 + timestamp when signing |
| Linux | `.deb`, `.rpm`, `.AppImage` | dependencies (`libwebkit2gtk-4.1-0`, `libgtk-3-0`) added by Tauri; section `utils`; AppImage without GStreamer (no media playback needed) |

Built in a container (Linux x86_64, 2026-10-18): see design 017 “Progress” (sizes, verification).

## Signing and notarisation (prepared, not configured)

Without secrets `release.yml` builds **unsigned** packages. Effect on users: README “Installation”.

### macOS – Developer ID + notarisation

Prerequisite: Apple Developer Program (Team), **Developer ID Application** certificate.

Step-by-step guide (certificate, API key, local build, verification with `spctl`/`stapler`, browser prompt):
**[macos-signing.md](macos-signing.md)** (Prompt 031).

| Secret | Contents |
|---|---|
| `APPLE_CERTIFICATE` | `.p12` of the Developer ID certificate, base64 (`base64 -i cert.p12`) |
| `APPLE_CERTIFICATE_PASSWORD` | password of the `.p12` |
| `APPLE_SIGNING_IDENTITY` | e.g. `Developer ID Application: GUI Expert GmbH (TEAMID)` |
| `APPLE_ID` | Apple ID for notarisation |
| `APPLE_PASSWORD` | app-specific password of that Apple ID |
| `APPLE_TEAM_ID` | Team ID |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | instead of Apple ID (recommended): App Store Connect API key – issuer ID, key ID, contents of the `.p8` |

Tauri signs with Hardened Runtime and submits for notarisation when `APPLE_ID`/`APPLE_PASSWORD`/`APPLE_TEAM_ID` are
set (an App Store Connect API key also works instead of Apple ID: `APPLE_API_KEY`, `APPLE_API_ISSUER`,
`APPLE_API_KEY_PATH`). The app does not need entitlements at present (no sandbox, no JIT other than the WebView's).
**Note:** macOS prompts per folder for protected disk locations (`~/Library/…`, other volumes); this is independent of
code signing.

### Windows – Code Signing

Option A (classic, prepared in `release.yml`): OV/EV certificate as `.pfx`.

| Secret | Contents |
|---|---|
| `WINDOWS_CERTIFICATE` | `.pfx`, base64 |
| `WINDOWS_CERTIFICATE_PASSWORD` | password of the `.pfx` |

The workflow imports it and sets `bundle.windows.certificateThumbprint`; Tauri signs `.exe`, `.msi` and the NSIS
installer (SHA-256, timestamp `http://timestamp.digicert.com`). Since 2023 new OV/EV keys usually live on
hardware/HSM – in that case **Option B**: Azure Trusted Signing or similar via `bundle.windows.signCommand` (command as
an argument array, e.g. `trusted-signing-cli`); secrets then `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`,
`AZURE_TENANT_ID`. Decision still open (cost, company setup).

### Linux

No signature required. Optional: checksums (`SHA256SUMS`) with the release, GPG signature of that file.

### Keychain and code signature (server connections, 034)

Saved server passwords are stored in the system keychain (service `io.github.krocon.filesandfolders`). The macOS
Keychain binds access to the **code signature**: an unsigned or ad-hoc signed build asks once after every new build
“… wants to access the keychain” (“Always Allow” lasts only until the next build). With a Developer ID signature,
permission persists across updates. Windows (Credential Manager) and Linux (Secret Service) do not check signatures.

## Check for updates (075) – implemented, without updater

The app queries `api.github.com/repos/krocon/files-and-folders-tauri/releases/latest` (manually via “Check for
updates…”, automatically only with `general.checkForUpdates`) and links to the release page. **Only published releases
are detected**: drafts (step 4 above) and pre-releases are not returned by GitHub there – so a new release reaches
users only once published. The tag must be SemVer (`vX.Y.Z`, matching `pnpm version:set`). Downloading and installing
stays with the user; a full updater (below) remains open.

## Updater (`tauri-plugin-updater`) – evaluated, **not enabled**

| Aspect | Assessment |
|---|---|
| Benefit | Updates without manual re-download; Windows/macOS/AppImage (not deb/rpm – handled by package managers) |
| Prerequisites | own key pair (`pnpm tauri signer generate`), public key in `tauri.conf.json` (`plugins.updater.pubkey`), private key as secret `TAURI_SIGNING_PRIVATE_KEY` (+ `_PASSWORD`); `bundle.createUpdaterArtifacts: true`; endpoint (`latest.json` of GitHub releases, generated by `tauri-action`) |
| Security | Signature check inside the plugin; new capability `updater:default` – narrow, fits CLAUDE.md §4. **Losing the key = no more updates** for installed versions (store the key safely) |
| macOS | Updates only make sense with a signed + notarised app |
| Recommendation | Only after licensing, code signing and the first public release; until then use GitHub releases manually. No keys generated. |

## Verification (acceptance)

| OS | What to check | Status 017 |
|---|---|---|
| Linux | install `.deb` (`apt install ./…deb`), launch, About shows the version; launch AppImage | built in container, see design 017 |
| macOS | open `.dmg`, drag app to Applications, launch (unsigned: right-click → Open) | **open** (no macOS in container) |
| Windows | install `-setup.exe` without admin, launch; install/uninstall `.msi` | **open** (no Windows in container) |

## Dependency licences

Report: [`licenses.md`](licenses.md) (`pnpm licenses:report > docs/licenses.md`). Status 017: all npm runtime
dependencies are permissive (MIT, Apache-2.0, 0BSD); Rust: nearly everything MIT/Apache/BSD/ISC/Zlib/Unicode, plus
**MPL-2.0** in 5 crates (`cssparser`, `cssparser-macros`, `dtoa-short`, `selectors` – via Tauri's build-time HTML
processing; `option-ext` – via `dirs`). MPL-2.0 is a file-level copyleft licence: for unmodified use, attribution and
source link suffice; it is compatible with any own licence (including proprietary).
Third-party notices: **`THIRD-PARTY-NOTICES.txt`** in the repository root, generated with `pnpm notices`
(`scripts/notices.mjs`, without `cargo about`): the licence texts of all shipped components – Rust crates across normal
dependencies of all target platforms (`cargo metadata`), npm runtime packages, Font Awesome (OFL 1.1 + MIT,
`scripts/notices/`) and the UnRAR licence text. Identical texts appear once with all components listed; crates without
a licence file receive the standard text of an offered licence (MIT/BSD with the authors from `Cargo.toml`). The file
is bundled in every package (`bundle.resources` in `tauri.conf.json`); `pnpm check` and the release workflow verify
that it is up to date via `pnpm notices:check` – run `pnpm notices` after dependency changes.
