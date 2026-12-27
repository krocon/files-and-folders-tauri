# Design 089: Files and Folders auf Unraid (Server im Docker-Container)

> **Status:** ✅ freigegeben von Marc am 27.12.2026 (Etappen 1–4 selbständig) · **Branch:** `feat/unraid-server` von
> `origin/main` · **Umfang:** L, vier Etappen · **Umsetzung:** [`089-unraid-server.plan.md`](089-unraid-server.plan.md)
> **Auftrag (Marc, 27.12.2026):** eine Version, die auf Unraid läuft – ein Datei-Manager für den Server. Einige Ordner
> ausschließen, wegen der Gefahr, etwas kaputt zu machen. `/` wird auf den Container-Pfad `/data` gemappt. Die Vorlage
> kommt nach `../unraid-templates`. Die normale Version für macOS, Windows und Linux bleibt unverändert.
> **Vorlagen:** `krocon/files-and-folders-mr` (`docs/docker-compose/unraid-simple`) für die Bedienung,
> `comic-commander-tauri` (Design 016, Server-Crate, Dockerfile, Vorlage) für die Technik.
> Gemeinsame Regeln: [`000-arbeitsweise.md`](000-arbeitsweise.md).

## Ziel

Marc öffnet im Browser `http://tower:8090`, meldet sich an und sieht die bekannte Oberfläche mit zwei Panels: links und
rechts Ordner **des Servers**. Kopieren, Verschieben, Umbenennen, Suchen und Entpacken laufen auf dem Server, ohne Umweg
über das Netz und auch dann weiter, wenn der Browser zu ist.

**Fehlschlag, auch wenn es technisch läuft:** Ein Klick beschädigt Unraid, Docker oder die VMs. Eine Datei geht beim
Kopieren zwischen `/mnt/user` und `/mnt/disk1` verloren. Jemand im Heimnetz löscht ohne Anmeldung einen Share. Die
Desktop-App ändert ihr Verhalten.

## Marcs Entscheidungen (27.12.2026)

| Nr. | Frage | Entscheidung |
|---|---|---|
| F1 | Was ist außer `/mnt` sichtbar? | **Nichts.** Die Vorlage mappt Host `/mnt` → Container `/data/mnt`; die Systemordner kommen gar nicht erst in den Container. `/` → `/data` funktioniert weiterhin, zu sehen ist dann dasselbe. |
| F2 | Einzelne Platten und Pools? | **Ausgeblendet**, mit `FNF_SHOW_DISKS=yes` einblendbar. Mischen mit `/mnt/user` bleibt immer verboten (E5). |
| F3 | Rechte? | **root** (meine Empfehlung war `99:100`). Umgesetzt in E6: alle Datei-Rechte von root, neue Dateien gehören trotzdem `nobody:users`. |
| F4 | Passwort? | **Pflicht.** Ohne `FNF_PASSWORD` startet der Server nicht (E7). |

## Wege

| | Weg | Urteil |
|---|---|---|
| A | **Server-Modus:** derselbe Rust-Kern hinter HTTP, dieselbe Angular-Oberfläche im Browser | **empfohlen.** Bei Comic Commander erprobt, alle Schutzregeln greifen im Kern |
| B | Desktop-App in einem Container mit VNC | wenig Arbeit, aber ein ferngesteuerter Bildschirm für alle; Shell, Terminal und externe Programme wären dabei, die Sperren griffen dort nicht |
| C | Das alte Image `krocon/files-and-folders` weiterpflegen | läuft als root und mappt die Shares ohne Sperren; älterer Funktionsstand, und der Code darf nicht übernommen werden (CLAUDE.md §8) |

## Was ich geprüft habe

In einer Wegwerf-Kopie, nicht im Repo:

- **Der Rust-Kern baut ohne Tauri.** Nach Abschalten von `commands`, `app_menu`, `window_state`, `window_gate` und `about`
  blieben zwei Stellen übrig (`debug_driver.rs`, `platform/os_drag.rs`); `listing_gate.rs` braucht nur `tokio` statt
  Tauris Laufzeit. Geprüft mit `cargo check --lib` auf dem Mac, **nicht unter Linux**: Dort muss auch der GTK-Teil in
  `platform/clipboard.rs` hinter das Feature.
- **Die Oberfläche baut für den Browser, ohne eine der 41 Fassaden zu ändern.** Eine eigene `tsconfig.web.json` lenkt
  `@tauri-apps/api/core` auf eine HTTP-Variante um.
- **Das Desktop-Bundle bleibt Byte für Byte gleich** (Prüfsumme über alle Dateien vor und nach der Änderung).

Noch **nicht** geprüft, weil Docker hier nicht lief und Unraid nur bei Marc steht: alles in Etappe 0.

## Befunde, die den Plan bestimmen

| Nr. | Befund | Folge |
|---|---|---|
| B1 | `paths::danger_of` kennt Systemordner als `/etc`, `/boot`, `/mnt/…`. Unter `/data/etc` **greift dieser Schutz nicht.** | Der Server rechnet jeden Pfad vor der Prüfung auf den Host-Pfad zurück (E4) |
| B2 | `/mnt/user/x` und `/mnt/disk1/x` können **dieselbe Datei** sein. Unraid warnt: Kopieren zwischen beiden kann Dateien zerstören. Unsere Engine hält sie für zwei Dateien. Beim „Verschieben“ mit „Überschreiben“ fängt sie einen Teil ab (`copy::unchanged`: Quelle nur löschen, wenn Gerät und Inode noch stimmen); verlassen kann man sich darauf nicht, weil Unraid bestimmt, auf welcher Platte die neue Datei landet. | eigene Regel (E5) |
| B3 | „Exclusive Shares“ sind Links wie `/mnt/user/appdata → /mnt/cache/appdata`. Das Ziel ist absolut und zeigt im Container **ins Leere**, weil dort alles unter `/data` liegt. | Im Image ist `/mnt` ein Link auf `/data/mnt` (E3) |
| B4 | Der Papierkorb der Crate `trash` legt `.Trash-99` an der Wurzel des Mounts an, also in `/mnt/user` neben den Shares. Klappt das nicht, **kopiert** sie nach `/config`. | eigener Papierkorb je Share (E8) |
| B5 | Der Namensindex der Palette ist ab Werk an und liest den ganzen Startordner. Auf Unraid weckt das **alle schlafenden Platten**. | im Server ab Werk aus (E9) |
| B6 | Ein Browser erlaubt über HTTP/1.1 nur sechs Verbindungen je Server, über alle Tabs zusammen. Jobs, Überwachung und Palette hätten je einen eigenen Strom. | ein gemeinsamer Ereignisstrom je Tab (E2) |

## Entscheidungen

### E1 – Aufteilung im Code

- `src-tauri/Cargo.toml`: Default-Feature **`desktop`** mit `tauri`, `tauri-build`, `open`, `trash`, `drag`, `gtk` und den
  Schlüsselbund-Crates als optionalen Abhängigkeiten. Die App wird gebaut wie bisher, kein Befehl ändert sich.
- Neue Crate `src-tauri/server/` (`files-and-folders-server`) im selben Workspace: `config`, `server`, `guard`, `api`,
  `events`, `images`, `web` nach dem Muster von Comic Commander (gleicher Autor, MIT).
- Abläufe mit eigenem Zustand, die heute in `commands.rs` stecken (Einstellungen, Themes, Vorlagen, Scan- und
  Vorschau-Tokens), ziehen in ein Modul `app.rs` ohne Tauri um. Beide Hüllen rufen es auf. `commands.rs` behält Namen,
  Parameter und Fehlercodes.

### E2 – Transport

- `POST /api/<command>` mit denselben Namen und Argumenten wie die Tauri-Commands. **Positivliste:** 61 der 152
  registrierten Commands (Anhang A). Alles andere antwortet mit 404.
- **Ein** Ereignisstrom je Tab (`GET /api/events`, `text/event-stream`, gelesen mit `fetch`). Er trägt Jobs, Überwachung,
  Palette und Bilder-Übersicht. Reißt er ab, macht die Seite dort
  weiter, wo er aufhörte (`after=<seq>`); fehlt etwas, lädt sie ihren Stand neu (`event: reset`). Hatte die Seite schon
  einen Strom, sagt sie das (`known=1`): Ein Server, der sie nicht kennt, wurde neu gestartet. Ein Tab im Hintergrund hält
  keinen Strom, sondern fragt alle 20 s nach (`once=1`).
- Bilder über `GET /preview/<token>` und `GET /thumb/<id>…` mit denselben Tokens wie die Schemata `fnfpreview` und
  `fnfthumb`.
- **Download** einer Datei: `POST /api/issue_download` prüft den Pfad und gibt ein Token zurück, `GET /download/<token>`
  liefert die Datei als Anhang. Ersetzt „Öffnen mit Standard-App“.
- Frontend: neuer Ordner `src/web/` (HTTP-Variante von `core` und `webview`), `tsconfig.web.json`, Konfiguration `web` in
  `angular.json`, Ausgabe nach `dist/web`. Ein Token `HOST` (`'desktop' | 'web'`) blendet Aktionen aus, die es im Browser
  nicht gibt; in der Desktop-App ist es fest `'desktop'`.

### E3 – Container

- Host `/mnt` → Container `/data/mnt`, Modus **`rw,slave`**. Ohne `slave` sieht der Container später eingehängte USB-Platten
  nicht und hält ausgehängte fest.
- **Im Image ist `/mnt` ein Link auf `/data/mnt`. Die App arbeitet überall mit den Unraid-Pfaden** (`/mnt/user/Filme`):
  Pfadzeile, Listen, Aufgaben und Meldungen zeigen sie ohne Umrechnung, und die absoluten Links der exklusiven Shares (B3)
  stimmen. Wer `/data/mnt/…` eintippt, landet am selben Ort. Die oberste Ebene ist `/mnt`.
- Dockerfile in drei Stufen: Node (Oberfläche) → Rust (Server) → `debian:trixie-slim`.
- `docker/entrypoint.sh` startet als root, übergibt **nur `/config`** an `PUID:PGID` und startet den Server mit den Rechten
  aus E6. **Nie ein `chown` unter `/data`.** Kein `--privileged`, kein Docker-Socket.
- Image `ghcr.io/krocon/files-and-folders`, amd64 und arm64, veröffentlicht mit jedem Release.

### E4 – Gesperrte Ordner

Drei Stufen, geschrieben als Unraid-Pfade:

| Stufe | Ordner | Wirkung |
|---|---|---|
| **fest gesperrt** | alles außerhalb von `/mnt` (auch wenn `/` gemappt ist) und der eigene Konfigurationsordner | nicht freigebbar |
| **gesperrt** | `/mnt/user/system` (`docker.img`, `libvirt.img`) | mit `FNF_SHOW` freigebbar |
| **geschützt** | `/mnt`, `/mnt/user`, jeder Share selbst, jede Platte unter `/mnt/disks` und `/mnt/remotes`; `appdata` und `domains` bis zur ersten Ebene darin | sichtbar; Löschen, Verschieben und Umbenennen nur mit der vorhandenen zweiten Bestätigung (`allowDangerous`) |

Mit `FNF_EXCLUDE` sperrt Marc weitere Ordner (oder einzelne Dateien), z. B. `/mnt/user/Backup`. Eine Sperre auf einem
Share gilt auch für denselben Ordner auf jeder Platte und jedem Pool (`/mnt/disk1/Backup`) und umgekehrt: Es sind dieselben
Dateien. Den eigenen Konfigurationsordner findet der Server beim Start
mit einer Markierungsdatei wieder, nicht am Namen (Gerät und Inode unterscheiden sich zwischen Share und Platte).

„Gesperrt“ heißt: nicht in der Liste, nicht über die Pfadzeile erreichbar (Fehler `path_excluded`), kein Ziel und keine
Quelle eines Jobs. Rekursive Jobs lassen solche Ordner aus und nennen das im Bericht. Ein Ordner, der einen gesperrten
enthält, lässt sich nicht verschieben, umbenennen oder löschen. Links dorthin gelten als gesperrt, weil am physischen Ort
geprüft wird.

**Feste Ebenen** (beim Umsetzen entschieden): `/mnt` und alles direkt darunter (`/mnt/user`, `/mnt/disk1`, `/mnt/disks`)
wird nie verändert, auch nicht mit zweiter Bestätigung, und dort entsteht nichts Neues: Ein Ordner in `/mnt/user` wäre ein
neuer Share, einer in `/mnt` läge im Arbeitsspeicher. Shares und Platten selbst (`/mnt/user/Filme`, `/mnt/disks/usb`)
fragen zweimal nach, ebenso die erste Ebene von `appdata` und `domains`. Ein Eintrag in `FNF_EXCLUDE` braucht mindestens
einen Share (`/mnt/user/Backup`); `FNF_SHOW` hebt nur eine Vorgabe-Sperre auf, die genau so heißt.

**Umsetzung:** ein Modul `access.rs` mit `Policy`. Die Desktop-App setzt keine, dann ist jede Prüfung ein Durchreichen.

1. Eingang: Jeder Pfad jedes Commands der Positivliste geht in `api.rs` durch `Policy::check`.
2. Jobs: `manager::validate` prüft alle Pfade einer Aufgabe an einer Stelle. Job-Arten nur aus einer Positivliste, ohne
   `shell`, `download`, `fetchImage`, `viewEntry`, `metadata`, `metadataInstall`, `simulate` und die drei Mole-Jobs.
3. Durchläufe: `access::read_dir` ersetzt `fs::read_dir` an den rund 20 Stellen in 18 Dateien, die Ordner lesen. Ein Test
   sucht im Quelltext nach direkten Aufrufen, damit keine neue Stelle die Sperre umgeht.
4. Letzter Schritt (aus dem Review): Alles, was anlegt, ersetzt, umbenennt oder löscht, fragt unmittelbar davor
   `access::check_put` oder `check_remove`; ein Test sucht im Quelltext nach direkten Aufrufen. Eine Aufgabe wird beim
   Einreihen **und** beim Start geprüft. Temporäre Dateien haben zufällige Namen und werden mit `create_new` geöffnet.
   Vorschau und Download prüfen beim Abruf noch einmal. Der eigene Ordner (`/config`) ist davon ausgenommen
   (`Settings.private`), für Pfade von außen bleibt er gesperrt.
5. **Darunter schützt nichts mehr:** Weil der Server alle Datei-Rechte hat (F3), gibt es keine zweite Grenze durch den
   Kernel. Deshalb ist nur `/mnt` gemappt, und deshalb prüfen die vier Stellen unabhängig voneinander.

### E5 – Platten und User-Shares nie mischen

- `/mnt/user0` und alles unter `/mnt`, was nicht `user`, `disks`, `remotes` oder `addons` ist (Platten und Pools mit
  beliebigem Namen), ist ab Werk ausgeblendet. `FNF_SHOW_DISKS=yes` zeigt es.
- Auch dann lehnt der Server jede Aufgabe ab, die eine Platte oder einen Pool **und** `/mnt/user` berührt: Kopieren,
  Verschieben, Synchronisieren, Dubletten, Gruppieren, Packen, Entpacken und Links. Fehler `mixed_disk_and_share`, mit dem
  Hinweis, beide Seiten über `/mnt/user` zu öffnen. Vergleichen lehnt ebenso ab, `/mnt/user0` zählt als eigene Seite, und
  `/mnt` als Startordner einer Aufgabe gilt als gemischt, sobald Platten eingeblendet sind.
- Ein exklusiver Share wird nach dem Weg beurteilt, auf dem er geöffnet wurde (`/mnt/user/appdata` bleibt ein User-Share).

### E6 – Rechte: wie root, aber neue Dateien gehören `nobody:users`

Als reiner root würde der Server neue Dateien `root:root` anlegen. Marc könnte sie über SMB nicht ändern, und Container, die
als `nobody` laufen, auch nicht. Deshalb:

- Der Server läuft als `PUID:PGID` (**`99:100`**), bekommt aber die Datei-Rechte von root als Capabilities mit:
  `DAC_OVERRIDE` (alles lesen und schreiben), `FOWNER` (Rechte und Zeiten ändern), `CHOWN` (Besitzer beim Verschieben auf
  einen anderen Datenträger behalten). Sonst nichts von root: keine Netz-, Mount- oder Kernel-Rechte, `no_new_privs`.
- **`UMASK=000`**: Neue Dateien und Ordner sind über SMB für alle änderbar, wie bei Unraid üblich.
- `FNF_ROOT=no` nimmt die Capabilities weg; dann gilt nur, was `PUID:PGID` darf. `PUID=0` bleibt möglich.

### E7 – Zugang

- `FNF_PASSWORD` ist Pflicht (HTTP Basic, Vergleich in konstanter Zeit). Nach fünf Fehlversuchen in Folge bremst der
  Server die Anmeldung dieser Adresse mit wachsender Pause (hinter einem Proxy zählen alle als eine Adresse).
- Aus Comic Commander übernommen: Prüfung von Hostname und Herkunft, strikte CSP, kein CORS, Grenzen für Anfragen und
  Ströme. HTTPS nur über einen Reverse Proxy.
- Das Log nennt Start, Ordner und Warnungen, nie Dateinamen.

### E8 – Löschen

Der Papierkorb liegt je Share in `<Share>/.Recycle.Bin/<bisheriger Pfad>` – derselbe Ordnername wie beim Unraid-Plugin
„Recycle Bin“. Der Server benennt nur um, kopiert nie und überschreibt nie; ist der Name belegt, wird ein freier gewählt.
Geht das nicht, meldet er wie heute `no_trash`, und endgültiges Löschen bleibt eine eigene Entscheidung. Ein Leeren aus der
Oberfläche gehört nicht zu dieser Version: Den Ordner sieht man als versteckten Ordner und kann ihn löschen. Die
Zugriffszeit wird auf „jetzt“ gesetzt, damit das Plugin einen alten Film nicht in der ersten Nacht entfernt.

### E9 – Was im Browser anders ist

| Thema | Lösung |
|---|---|
| Startordner, `~` | `/mnt/user` |
| Pfadzeile | zeigt und nimmt Unraid-Pfade (`/mnt/user/Filme`); `/data/mnt/…` geht auch |
| Laufwerke im Ordnermenü | Shares, `/mnt/disks/*`, `/mnt/remotes/*` statt der Mounts des Containers |
| Tabs, Ordnergedächtnis | je Browser-Tab (`sessionStorage`, ein neuer beginnt mit dem letzten Stand aus `localStorage`), Favoriten gemeinsam; Einstellungen, Farbschemata und Vorlagen gelten für alle |
| Zwei Seiten speichern | Einstellungen als Änderung (`change_settings`), der Server führt zusammen; ganze Dateien (Kürzel, Farbschemata, Buttons …) nur, wenn die Seite den aktuellen Stand kennt, sonst `changed_elsewhere` |
| Mehrere Browser | Alle sehen dieselben Aufgaben. Eine Konfliktfrage erscheint überall, die erste Antwort gilt |
| Palette | Index ab Werk aus, Live-Suche geht. Der Server richtet sich nach `settings.json`, nie nach dem, was eine Seite beim Laden schickt |
| Tasten | `F3`, `F5`–`F8` fängt die Seite ab. `Strg+T`, `Strg+W`, `Strg+Tab` und `Strg+Bild↑/↓` behält der Browser: eine `keymap.web.json` gibt den Tab-Aktionen Ersatzkürzel |
| Zwischenablage | Kopieren geht über `http://` mit dem vorhandenen Rückfall, Einfügen von Dateien nicht |

**Nicht in dieser Version:** Terminal, Shell-Zeile, externe Tools, Startermenü und Doppelklick-Aktionen (sie würden jede
Sperre umgehen; Unraid hat ein eigenes Terminal), Server-Verbindungen, URL-Download, Bild-Drop, ExifTool, Mole, MCP,
Live-Farbeditor im Zweitfenster, Update-Prüfung (macht Unraid), Benutzerkonten, Handy-Layout.
**Hochladen vom PC** ist der naheliegende nächste Prompt.

## Vorlage für `../unraid-templates`

`templates/files-and-folders.xml`, dazu `images/files-and-folders/` (Icon, drei Screenshots) und eine Zeile im README.
Aufbau wie `comic-commander.xml`. Die Einträge:

| Feld | Ziel | Vorgabe | Anzeige |
|---|---|---|---|
| WebUI (Port) | `8080` | `8090` (8080 belegt Comic Commander) | immer |
| Shares (Pfad, `rw,slave`) | `/data/mnt` | `/mnt` | immer |
| Appdata (Pfad, `rw`) | `/config` | `/mnt/user/appdata/files-and-folders` | immer |
| Password (maskiert, **Pflicht**) | `FNF_PASSWORD` | leer | immer |
| Excluded folders | `FNF_EXCLUDE` | leer | immer |
| Unlock folders | `FNF_SHOW` | leer | erweitert |
| Show disks and pools | `FNF_SHOW_DISKS` | `no` | erweitert |
| Allowed host names | `FNF_ALLOWED_HOSTS` | leer | erweitert |
| Root rights | `FNF_ROOT` | `yes` | erweitert |
| PUID / PGID / UMASK | – | `99` / `100` / `000` | erweitert |

## Etappen

Jede Etappe endet mit grünem `pnpm check`, einem Pull Request und dem Nachweis, dass die Desktop-App gleich bleibt.

### Etappe 0 – Fragen an den echten Server (Marc, nur lesend)

Im Unraid-Terminal. Der dritte Befehl lädt einmal ein kleines Debian-Image.

```bash
findmnt -l -o TARGET,PROPAGATION,FSTYPE | grep -E '^/( |mnt)'
```

```bash
ls -la /mnt /mnt/user; ls -ld /boot
```

```bash
docker run --rm -v /mnt:/data/mnt:ro,slave debian:trixie-slim ls -la /data/mnt /data/mnt/user
```

Geklärt wird: Nimmt Docker `slave` für `/mnt` an? Sind Shares exklusiv (Links)? Wie heißen die Pools?

### Etappe 1 – Kern ohne Fenster

- [x] Feature `desktop`, Workspace, GTK- und Schlüsselbund-Teile hinter dem Feature, `listing_gate` auf `tokio`
- [x] `app.rs` mit den gemeinsamen Abläufen; zuerst Tests, die das heutige Verhalten festhalten
- [x] CI: Kern unter Linux ohne WebKit-Pakete bauen und testen; `version.mjs` und `notices.mjs` kennen die zweite Crate

**Fertig, wenn** die Desktop-Tests unverändert grün sind und der Kern unter Linux ohne GTK baut.

### Etappe 2 – Schutzregeln (vor dem ersten Schreibzugriff über das Netz)

- [x] `access.rs`: Sperrstufen, Host-Pfad ↔ `/data`, physischer Ort, Vorfahren, `FNF_EXCLUDE`/`FNF_SHOW`; Testkatalog
- [x] `access::read_dir` an allen Stellen, Quelltext-Test; `manager::validate` und `DangerCheck` mit Host-Pfaden
- [x] Mischverbot (E5) und Papierkorb je Share (E8), beide zuerst mit rotem Test

**Fertig, wenn** ein nachgebauter Unraid-Baum im Temp-Ordner jeden Angriff übersteht: `..`, Links in gesperrte Ordner,
exklusiver Share, Löschen und Verschieben eines Vorfahren, jede rekursive Job-Art über `/data`.

### Etappe 3 – Server und Oberfläche

- [x] Server-Crate: `config`, `guard`, `api` (Positivliste), `events`, `images`, Download, statische Dateien, sauberer Stopp
      (laufende Jobs abbrechen, Temp-Dateien weg)
- [x] `src/web/`, `tsconfig.web.json`, `HOST`, ausgeblendete Aktionen, `keymap.web.json`, Sitzung im Browser, Laufwerke
- [x] Test: Desktop-Bundle ohne Web-Code; Abgleich der Positivliste mit `generate_handler!`

**Fertig, wenn** die Server-Binary auf dem Mac gegen einen Testordner alle Akzeptanzkriterien erfüllt, auch mit zwei Browsern.

### Etappe 4 – Container, Vorlage, Doku

- [x] `Dockerfile`, `docker/entrypoint.sh`, `docker/smoke-test.sh`, `.github/workflows/docker.yml`
- [x] Vorlage und Bilder in `../unraid-templates` (eigener Commit dort, Push nur auf Ansage)
- [x] `docs/server.md`, `docs/unraid.md` (englisch und deutsch), `docs/architecture.md`, README, `CLAUDE.md`
- [x] Review durch einen frischen Reviewer: `guard`, `api`, `access`, Papierkorb, `entrypoint.sh`
- [ ] Abnahme auf Marcs Unraid mit dem Tag `edge`, zuerst nur mit einem **Test-Share**

## Akzeptanzkriterien

Offen bleibt, was nur der echte Server zeigt.

- [ ] Aus der Vorlage installiert, öffnet der WebUI-Knopf die App. (Ohne Passwort kein Zugriff, ohne `FNF_PASSWORD` kein
      Start: im Container geprüft.)
- [x] `/mnt` ist die oberste Ebene. `/boot` in der Pfadzeile und ein Link nach `/etc` enden mit `path_excluded`.
- [x] Ein Suchlauf und eine Speicherbelegung über `/mnt/user` lassen gesperrte Ordner aus und sagen das.
- [x] Einen ganzen Share zu löschen verlangt die zweite Bestätigung; `/mnt/user/system` ist nicht erreichbar.
- [x] Mit eingeblendeten Platten wird Kopieren von `/mnt/disk1/…` nach `/mnt/user/…` abgelehnt.
- [x] Gelöschtes liegt in `.Recycle.Bin` seines Shares; in `/mnt/user` entsteht kein neuer Ordner.
- [x] Eine große Kopie läuft nach dem Schließen des Browsers weiter und ist beim nächsten Öffnen wieder zu sehen.
- [ ] Neue Dateien sind über SMB änderbar. (Der Server ändert auch Dateien fremder Besitzer, neue Dateien gehören
      `nobody:users`: im Container geprüft.)
- [ ] Starten und Liegenlassen weckt keine schlafende Platte. (Kein Index, keine Zählung beim Laden der Seite: geprüft;
      ob Unraid die Platten schlafen lässt, zeigt der Server.)
- [x] Desktop: `pnpm check` grün, Debug-Build startet, Web-Code fehlt im Bundle, Menüs und Tasten unverändert.

## Risiken

- **Wer das Passwort hat, kann alle Shares löschen.** Deshalb Pflicht-Passwort, Papierkorb als Standard und der Rat, den
  Server nur im Heimnetz oder hinter HTTPS zu betreiben.
- **Zwischen Prüfung und Zugriff** kann ein anderes Programm einen Link austauschen. Mit
  root-Rechten (F3) fängt das kein Kernel mehr ab; erreichbar bliebe höchstens, was im Container liegt – `/mnt` und das Image.
- **`/mnt/user` ist ein FUSE-Dateisystem:** Ob Umbenennen ohne Ersetzen, Überwachung und Tempo passen, zeigt erst Marcs
  Server. Für das Umbenennen gibt es schon einen Rückfall (`platform::rename_noreplace`).
- **Sechs sichtbare Fenster** desselben Browsers verbrauchen alle seine Verbindungen (B6); Tabs im Hintergrund zählen
  nicht. Hinter einem Proxy mit HTTP/2 entfällt das.

## Anhang A – Commands des Servers

`list_directory resolve_location diagnose_missing_path make_dir create_file rename_entry check_paths create_folders
collect_files find_empty_dirs cancel_clean_scan describe_paths get_properties read_preview diff_files list_volumes
set_archive_password` · Jobs: `subscribe_jobs start_job start_job_now cancel_job pause_job resume_job resolve_conflict
list_jobs clear_finished_jobs retry_job plan_rename undo_rename` · Speicherbelegung: `disk_usage_view disk_usage_largest
disk_usage_locate disk_usage_prune disk_usage_release` · Dubletten, Bilder: `classify_paths duplicate_thumbnails
load_duplicate_rules save_duplicate_rules image_overview_open image_overview_close` · Palette: `palette_configure
palette_status palette_query palette_cancel palette_rebuild palette_clear` · Überwachung: `subscribe_watch watch_dirs` ·
Konfiguration: `get_app_info load_settings save_settings load_keymap_override save_keymap_override load_themes save_themes
load_buttons save_buttons load_file_types save_file_types load_rename_presets save_rename_presets`

Neu, nur im Server: `issue_download`, `resolve_session` (prüft die Tabs, die der Browser sich gemerkt hat).

## Quellen

- Unraid: [Shares](https://docs.unraid.net/unraid-os/using-unraid-to/manage-storage/shares/) (nie zwischen User-Share und
  Platte kopieren), [User Share Copy Bug](https://forums.unraid.net/topic/32836-user-share-copy-bug/)
- Exklusive Shares als Links:
  [Docker mounts for shares with exclusive access](https://forums.unraid.net/topic/197323-docker-mounts-for-shares-with-exclusive-access/)
- `slave`: [Slave option for volume setting](https://forums.unraid.net/topic/50727-62-slave-option-for-volume-setting-what-is-it-and-where-is-it-solved)
- `.Recycle.Bin`: [Recycle Bin (vfs_recycle)](https://forums.unraid.net/topic/41044-recycle-bin-vfs-recycle-for-smb-shares/)
- Alt: [`unraid-simple/docker-compose.yml`](https://github.com/krocon/files-and-folders-mr/blob/main/docs/docker-compose/unraid-simple/docker-compose.yml)

## Review

Zwei frische Reviewer am 27.12.2026, beide mit laufendem Container; jeder Befund bekam zuerst einen roten Test.

**A – Server** (`access`, `guard`, `api`, Jobs, `entrypoint.sh`), behoben:

- Eine gesperrte Datei konnte beim Zusammenführen, Umbenennen oder Entpacken ersetzt werden; temporäre Dateien hatten
  erratbare Namen und folgten untergeschobenen Links.
- Eine wartende Aufgabe, eine Vorschau und ein Download wurden nur einmal geprüft.
- Eine Sperre auf Platte oder Pool galt nicht für den Share; die Überwachung nannte Namen gesperrter Ordner.
- `FNF_EXCLUDE`: zwei Ordner in einem Eintrag oder falsche Groß-/Kleinschreibung sperrten nichts, ohne es zu sagen.
- Eine gelöschte Datei im Papierkorb versperrte einen Ordner gleichen Namens.

Bewusst so gelassen: `429` auch mit richtigem Passwort während der Wartezeit (sonst ein Orakel), 512 Verbindungen ohne
Anmeldung aus dem Heimnetz, Actions per Tag statt per Prüfsumme.

**B – Oberfläche und unveränderte Desktop-App**, behoben:

- Jeder Seitenaufruf startete kurz den Namensindex und hätte alle Platten geweckt.
- Eine ruhige Seite bemerkte einen Neustart des Servers nicht.
- Zwei Seiten überschrieben sich Einstellungen, zwei Tabs die Sitzung; sechs Tabs blockierten alles.
- Eine verlorene Antwort auf eine Konfliktfrage ließ die Aufgabe stehen.
- `F5` und „Zurück“ luden die Seite bei offenem Dialog neu; nach einem Neustart ging ein halb getippter Name verloren.
- Einen Share in den Papierkorb zu löschen wurde erst zugesagt und scheiterte dann; tote Einträge für den lokalen Webserver
  und die Update-Prüfung; Fehlermeldungen ohne Text.

**Bei der Abschlussprüfung** gegen die Akzeptanzkriterien: Suche, Speicherbelegung und Ordnergröße ließen gesperrte
Ordner aus, ohne es zu sagen. Jetzt zählen sie als „nicht lesbar“ (`access::missed_in`), ausgeblendete Platten nicht –
deren Dateien stehen in den Shares.

Im gemeinsamen Code geändert (wirkt auch im Desktop, dort ohne sichtbare Folge): Scheitert die Antwort auf eine
Konfliktfrage, wird sie erneut gestellt. Gefunden, aber älter als dieser Prompt: Dieselbe Adresse noch einmal in die
Pfadzeile getippt verliert die Auswahl unter dem Cursor.

## Fortschritt

- 27.12.2026: Beide Reviews abgearbeitet, Abschlussprüfung grün. Offen: Abnahme auf Marcs Unraid (`docs/de/unraid.md`).
- 27.12.2026: Etappe 4 fertig (Image, `docker/smoke-test.sh`, Vorlage und Bilder in `../unraid-templates`, Doku).
- 27.12.2026: Etappe 3 fertig (Server, Oberfläche im Browser, `pnpm server:e2e` in Chrome und Firefox).
- 27.12.2026: Etappen 1 und 2 fertig (Kern ohne Fenster, Schutzregeln, Papierkorb, Besitzer); macOS und Linux grün.
- 27.12.2026: Freigabe mit F1–F4; Pfadmodell vereinfacht (E3), Rechte neu (E6).
- 27.12.2026: Entwurf; Machbarkeit von Kern und Web-Build in einer Wegwerf-Kopie geprüft.
