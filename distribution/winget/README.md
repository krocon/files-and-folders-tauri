# winget

Manifeste für [`microsoft/winget-pkgs`](https://github.com/microsoft/winget-pkgs), Paket `MarcKronberg.FilesAndFolders`, je Version ein
Ordner `manifests/m/MarcKronberg/FilesAndFolders/<Version>/` mit drei Dateien (Version, Installer, Texte). Gleicher Aufbau wie bei
Comic Commander (`comic-commander-tauri/distribution/`).

Stand 31.12.2026: 1.22.0 eingereicht als [microsoft/winget-pkgs#523025](https://github.com/microsoft/winget-pkgs/pull/523025).

## Neue Version

1. Release veröffentlichen, dann den Ordner der letzten Version kopieren und `PackageVersion`, `ReleaseDate`, `ReleaseNotesUrl`
   und beide `InstallerUrl` anpassen.
2. `InstallerSha256` aus `gh release view vX.Y.Z --json assets` (`digest`), in GROSSBUCHSTABEN.
3. `ProductCode` neu auslesen: Er steht nur in der MSI (Tabelle `Property`) und ist bei jedem Build ein anderer. Der `UpgradeCode`
   bleibt (`src-tauri/tauri.conf.json`).
4. Aktuelle Schema-Version prüfen (`doc/manifest/schema` in winget-pkgs) und in `$schema` und `ManifestVersion` setzen.
5. Auf Windows, wenn eines da ist: `winget validate --manifest <Ordner>` und `winget install --manifest <Ordner>`.
6. Ein PR je Paket und Version.

## Regeln

- `PrivacyUrl` ist Pflicht für die Aufnahme (Richtlinie 1.5.1) und zeigt auf `site/privacy.html`. Die Seite muss vor dem PR
  erreichbar sein.
- Die Installer für Windows sind nicht signiert: im PR sagen.
- Keine E-Mail-Adresse in den Manifesten, Support läuft über die GitHub-Issues.
