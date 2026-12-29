[English](README.md) · **Deutsch** · [Français](README-fr.md) · [Español](README-es.md) · [Polski](README-pl.md) · [Русский](README-ru.md)

<p align="center">
  <img src="docs/logo/png/ff-green-128x128.png" width="96" height="96" alt="Logo von Files and Folders">
</p>

<h1 align="center">Files and Folders (FnF)</h1>

<p align="center">
  <b>Ein schneller, tastaturorientierter Zwei-Panel-Dateimanager für macOS, Windows und Linux –<br>
  im Geist von Norton Commander und Total Commander.</b>
</p>

<p align="center">
  <img alt="Lizenz: MIT" src="https://img.shields.io/badge/license-MIT-green">
  <img alt="Plattformen: macOS | Windows | Linux" src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue">
  <a href="https://github.com/krocon/files-and-folders-tauri/releases"><img alt="Release: v1.22.0" src="https://img.shields.io/github/v/release/krocon/files-and-folders-tauri?label=release"></a>
</p>

![Files and Folders im klassischen Norton-Farbschema: zwei Panels mit Tabs, vier markierten Fotos und der Button-Leiste](docs/screenshots/readme/two-panels.png)

**Werde zum Meister der Dateiverwaltung.** Seit 2016 baue ich Dateimanager für mich selbst – zuerst einen,
der im Browser lief, jetzt eine echte Desktop-App. FnF stellt zwei Ordner nebeneinander, lässt dich alles mit
der Tastatur erledigen und führt langsame Aufgaben im Hintergrund aus, während du weiterarbeitest. Kopieren,
Verschieben, hunderte Dateien auf einmal umbenennen, Dubletten finden, in Archive und auf Server schauen –
ganz ohne Griff zur Maus.

> [!NOTE]
> **Version 1.22.0 ist verfügbar** – Pakete für macOS, Windows und Linux auf der [GitHub-Releases-Seite](https://github.com/krocon/files-and-folders-tauri/releases)
> (siehe [Installation](#installation)).
> Die automatisierten Tests laufen unter Linux, macOS und Windows, aber einige Plattform-Eigenheiten (Papierkorb je Laufwerk
> unter Windows, Attribute, Links) brauchen noch Praxistests auf echten macOS- und Windows-Rechnern. Sichere, was dir
> wichtig ist – und sag mir Bescheid, wenn etwas hakt.

## Hauptfunktionen

1. [Zwei Panels, überall Tabs](#zwei-panels-überall-tabs)
2. [Tastatur zuerst – jede Funktion ist einen Tastendruck entfernt](#tastatur-zuerst)
3. [Alles finden über die Befehlspalette](#alles-finden-über-die-befehlspalette)
4. [Jobs im Hintergrund](#jobs-im-hintergrund)
5. [Standardmäßig sicher](#standardmäßig-sicher)
6. [Mehrfach-Umbenennen mit Vorschau und Rückgängig](#mehrfach-umbenennen-mit-vorschau-und-rückgängig)
7. [Metadaten mit ExifTool](#metadaten-mit-exiftool)
8. [Suchen in einen Tab](#suchen-in-einen-tab)
9. [Flache Ansicht](#flache-ansicht)
10. [Dubletten und ähnliche Bilder](#dubletten-und-ähnliche-bilder)
11. [Speicherbelegung](#speicherbelegung)
12. [Archive wie Ordner](#archive-wie-ordner)
13. [FTP-, FTPS- und SFTP-Server](#ftp--ftps--und-sftp-server)
14. [Betrachter und Schnellansicht](#betrachter-und-schnellansicht)
15. [Dateien vergleichen](#dateien-vergleichen)
16. [Ordner vergleichen und synchronisieren](#ordner-vergleichen-und-synchronisieren)
17. [Dateien gruppieren und Ordner aufräumen](#dateien-gruppieren-und-ordner-aufräumen)
18. [Von URLs herunterladen](#von-urls-herunterladen)
19. [Mac aufräumen mit Mole](#mac-aufräumen-mit-mole)
20. [Shell-Zeile](#shell-zeile)
21. [Terminal](#terminal)
22. [Startermenü](#startermenü)
23. [Farbschemata](#farbschemata)
24. [Und noch mehr](#und-noch-mehr)

Tastenkürzel sind als _Windows/Linux · macOS_ angegeben. Alle lassen sich anpassen.

## Zwei Panels, überall Tabs

**Quelle links, Ziel rechts – der schnellste Weg, Dateien zu bewegen.**
Jede Seite hat eine klickbare Pfadleiste, Favoriten, eine Statuszeile und beliebig viele Tabs. Ziehe Tabs zum
Umsortieren oder auf die andere Seite, tausche die Panels oder zeige im Ziel denselben Ordner wie in der Quelle.
Tabs, Cursor, Markierungen, Sortierung und Spaltenbreiten überleben einen Neustart; jeder Tab merkt sich sogar seine
letzten 50 Ordner.

Klicke in die Pfadleiste (oder drücke `Strg+L` / `⌘L`) und tippe oder füge ein, wohin du möchtest. Ein Ordner wird
angezeigt; der vollständige Pfad einer **Datei** wechselt in ihren Ordner, setzt den Cursor auf die Datei und öffnet
sie genau wie ein Doppelklick – inklusive deiner Doppelklick-Aktionen. `Shift+Enter` wechselt nur dorthin und öffnet
nichts.

`Tab` Seite wechseln · `Strg+T` / `Strg+W` neuer / Tab schließen · `Strg+U` Panels tauschen · `Strg+Alt+O` Ziel = Quelle ·
macOS: `Tab` · `⌘⌥T` / `⌘⌥W` · `⌘U` · `⌘⌥O`

## Tastatur zuerst

**Jede Funktion ist eine Aktion mit Namen und Kürzel – ein paar Buchstaben tippen, Enter drücken.**
Die _Befehlspalette_ findet jede Aktion nach Namen und zeigt ihr Kürzel, sodass du die Tasten nebenbei lernst. Das
Menü _Aktionen_ listet alle gruppiert auf. Die klassischen Tasten sitzen genau dort, wo du sie erwartest: `F3` Ansehen,
`F5` Kopieren, `F6` Verschieben, `F7` Neuer Ordner, `F8` Löschen. Die Button-Leiste unten wechselt mit `Shift`, `Alt`
und `Strg`.

`Strg+Shift+P` Palette · `Strg+F12` Aktionen-Menü · `Strg+Shift+K` Tastenkürzel ·
macOS: `⌘⇧P` · `⌃K ⌃M` · `⌘⇧K`

Jeder Dialog funktioniert gleich: `Enter` = Hauptschaltfläche (auch aus Textfeld oder Checkbox heraus), `Esc` =
Abbrechen, `Strg`/`⌘` + Buchstabe = die übrigen Schaltflächen (Taste gedrückt halten zeigt die Buchstaben).
Unwiderrufliche Aktionen wie _Endgültig löschen_ brauchen `Strg+Shift`/`⌘⇧` + Buchstabe – `Enter` löscht niemals
endgültig.

![Die Befehlspalette: Tippen von „co“ listet Copy, Connect to server … mit ihren Kürzeln und darunter passende Ordner](docs/screenshots/readme/keyboard.png)

<details>
<summary>Das Menü <i>Aktionen</i> – alle Aktionen in vier Spalten</summary>

![Das Aktionen-Menü: alle Aktionen gruppiert in vier Spalten mit ihrem Tastenkürzel](docs/screenshots/readme/actions-menu.png)

</details>

## Alles finden über die Befehlspalette

**Tippe `invoice 2025` – Dateien aus all deinen Ordnern, Aktionen und Ordner in einer Liste, und handle sofort auf einem Treffer.**
Die Palette durchsucht einen Namensindex, der im Hintergrund aufgebaut und aktuell gehalten wird (nur Namen, Größen und
Zeiten, ausschließlich im Arbeitsspeicher – etwa 50 MB je Million Dateien), plus direkt deine Tabs, Favoriten und
zuletzt besuchten Ordner. Jedes Wort muss im Namen oder einem darüberliegenden Ordner vorkommen; Groß-/Kleinschreibung
und Akzente spielen keine Rolle. Grenze die Treffer mit `ext:pdf`, `in:Projects`, `size>10m`, `modified:2025` oder
`is:dir` ein; `>` zeigt nur Aktionen, `~/` vervollständigt einen Pfad. Auf einem Treffer funktionieren die gewohnten
Tasten: `Enter` öffnet, `F3` zeigt eine Vorschau neben der Liste, `F5`/`F6` öffnen den Kopieren-/Verschieben-Dialog mit
der anderen Seite als Ziel, `Shift+F6` benennt um; `Tab` bietet alles Weitere – zum Speicherort springen, ähnliche
Dateien finden, Elternordner analysieren, alle Treffer in einem Ergebnis-Tab anzeigen.

`Strg+Shift+P` Palette · `Tab` Aktionen zum Treffer · `Einfg` mehrere markieren ·
macOS: `⌘⇧P` · `Tab` · `Insert`

![Die Befehlspalette für „invoice 2025“: fünf Dateien aus Downloads, Documents und Projects mit hervorgehobenen Wörtern](docs/screenshots/readme/palette.png)

## Jobs im Hintergrund

**Starte einen großen Kopiervorgang und arbeite einfach weiter – die App friert nie ein.**
Kopieren, Verschieben, Löschen, Packen und Suchen laufen als Jobs mit Fortschritt, Rate und Restzeit. Pausiere sie,
setze sie fort oder brich sie ab; mehrere Jobs reihen sich in einer Warteschlange ein. Langsame Netzlaufwerke und
Server werden genauso behandelt – die Panels bleiben benutzbar.

`F5` Kopieren · `F6` Verschieben · `Strg+F11` Tasks · macOS: `F5` · `F6` · `⌃K F6`

![Die Task-Liste: ein Kopiervorgang bei 62 Prozent mit Rate und Pause-Taste, ein wartendes Verschieben und ein abgeschlossenes Löschen](docs/screenshots/readme/jobs.png)

## Standardmäßig sicher

**Gelöschtes landet im Papierkorb, nichts wird ungefragt überschrieben.**
Existiert eine Datei bereits, siehst du beide Versionen mit Größe und Datum und entscheidest einmal – oder für alle
weiteren Konflikte: überschreiben, überspringen, überschreiben wenn neuer oder umbenennen. Kopien werden zuerst unter
einem temporären Namen geschrieben, sodass es niemals eine halb fertige Datei unter dem echten Namen gibt. Umbenennen
überschreibt niemals, und gefährliche Ziele (Wurzel, Home, Systemordner) verlangen eine zweite Bestätigung.

`F8` Papierkorb · `Shift+F8` endgültig löschen · macOS: `F8`, `⌘⌫` · `⇧F8`, `⌘⌥⌫`

![Die Konfliktabfrage: die neue und die vorhandene IMG_4738.jpg mit Größe und Datum, Schaltflächen Überschreiben, Überspringen, Umbenennen, Überschreiben wenn neuer und Kopieren abbrechen](docs/screenshots/readme/safety.png)

## Mehrfach-Umbenennen mit Vorschau und Rückgängig

**Benenne hunderte Dateien in einem Rutsch um – und sieh jeden neuen Namen, bevor du auf den Knopf drückst.**
Baue Namen aus Makros wie `[N]` Name, `[E]` Endung, `[C]` Zähler, `[D]` Datum, nutze Groß-/Kleinschreibregeln,
Suchen und Ersetzen mit regulären Ausdrücken, ersetze Umlaute und riskante Zeichen. Fehler (doppelte Namen, ungültige
Zeichen) zeigt die Vorschau direkt an. Speichere deine Muster als Vorlagen – und wenn es ein Versehen war: Rückgängig.

`Strg+M` · macOS: `⌘F6`

![Mehrfach-Umbenennen: das Muster „Italy 2026 - [C].[E]“ macht aus vier Fotos „Italy 2026 - 0001.jpg“ und so weiter](docs/screenshots/readme/multi-rename.png)

## Metadaten mit ExifTool

**Fotos nach dem Aufnahmetag benennen, Musik nach Künstler und Titel.**
Ist [ExifTool](https://exiftool.org/) installiert, liest FnF, was in deinen Dateien steht – nur lesend, Metadaten
werden nie verändert.

- Das **Mehrfach-Umbenennen** kennt Platzhalter, aus dem Menü _Metadaten…_ oder getippt: `[=@taken]_[C].[E]` →
  `2026-08-14_17-03-22_0001.jpg`, `[=Artist] - [=Title].[E]`, `[=@track] - [=Title].[E]`. Du wählst, was bei einem
  fehlenden Wert passiert (Datei auslassen, Dateidatum nehmen, eigener Text) und ob der Zähler der Liste oder dem
  Aufnahmedatum folgt. Ein Wert führt nie aus dem Ordner hinaus: Trennzeichen und Steuerzeichen werden entfernt.
- **Eine Tabelle aller Metadaten** einer Datei mit Filter, Wert kopieren und als Platzhalter kopieren:
  `Alt+F3` · `⌥F3`, `M` im Betrachter (`F3`), ein Umschalter in der Schnellansicht, ein Reiter in den Eigenschaften.
- **Dateien nach Metadaten gruppieren** (etwa `[=@taken;YM]` – ein Ordner je Monat), **Select if…** mit
  Metadaten-Bedingungen (_Fotos ohne Aufnahmedatum_, _Fotos mit GPS_) und **Suche nach Metadaten** (bis zu drei
  Bedingungen, etwa `Model` enthält `X-T5`).

ExifTool ist **kein Teil von Files and Folders**. Es muss Version 12.38 oder neuer sein: Unter macOS installiert der
Hinweis im Dialog es nach einem Klick über Homebrew (`brew install exiftool`), sonst gibt es das Paket auf
exiftool.org; unter Linux `sudo apt install libimage-exiftool-perl` bzw. `sudo dnf install perl-Image-ExifTool`;
unter Windows das Paket von exiftool.org laden und `exiftool(-k).exe` in `exiftool.exe` umbenennen. Gelesen werden
nur lokale Dateien (nicht auf Servern und nicht in Archiven). Unter KDE öffnet `Alt+F3` das Fenstermenü des Desktops –
gib der Aktion dort ein anderes Kürzel.

![Mehrfach-Umbenennen mit Metadaten-Platzhalter: Das Muster "[=@taken]_[C].[E]" macht aus Fotos Namen aus Aufnahmedatum und Zähler](docs/screenshots/readme/metadata.png)

## Suchen in einen Tab

**Suchergebnisse landen in einem Tab, mit dem du wie mit einem Ordner arbeitest.**
Suche nach Namen (Glob oder Regex), Inhalt, Größe, Datum und Tiefe; Treffer strömen schon während der Suche herein.
Kopiere, verschiebe, lösche, benenne um oder betrachte Treffer direkt, springe zum Ordner eines Treffers oder führe die
Suche erneut aus. Speichere häufige Suchen als Vorlagen.

`Alt+F7` Suchen · `Strg+Shift+F7` Erneut suchen · `Alt+F10` Ordner suchen · macOS: `⌥F7` · `⌘⇧F7` · `⌥F10`

![Suche nach *.jpg: 22 Treffer in einem eigenen Tab mit Ordner-Spalte](docs/screenshots/readme/search.png)

## Flache Ansicht

**Jede Datei unterhalb eines Ordners in einer Liste.**
Wie die Zweigansicht im Total Commander: alle Dateien aller Unterordner im selben Tab, mit einer Spalte _Pfad_.
Sortiere, markiere, kopiere, lösche oder benenne sie um – quer über alle Unterordner hinweg. Dieselbe Taste schaltet
zurück zur normalen Ansicht.

`Strg+B` · macOS: `⌘B`

![Flache Ansicht des Foto-Ordners: 36 Einträge aus dem Ordner und seinen Unterordnern Edited, Panorama und Videos](docs/screenshots/readme/flat-view.png)

## Bilderübersicht

**Finde ein Bild, indem du es siehst.**
Eine Taste verwandelt das Fenster von zwei Panels in ein Raster aus Vorschaubildern, wie ein Fotobrowser: links ein
Ordnerbaum, Kacheln, deren Größe du per Schieberegler (oder `Strg` + Mausrad) anpasst, wahlweise alle Bilder aller
Unterordner. Ein Doppelklick zeigt das Bild groß – im Fenster oder im Vollbild (`F` schaltet um), Pfeiltasten blättern
weiter. Markiere Bilder und kopiere, verschiebe oder lösche sie wie gewohnt; dieselbe Taste (oder `Esc`) bringt die
Panels exakt so zurück, wie sie waren. Vorschaubilder entstehen im Hintergrund (neueste Anforderung zuerst) und landen
im Cache; Kamera-RAW-Dateien zeigen ihre eingebettete Vorschau.

`Strg+Shift+I` · macOS: `⌘⇧I`

## Dubletten und ähnliche Bilder

**Speicherplatz ohne Angst freigeben: Regeln entscheiden, welche Kopie bleibt.**
Finde Dateien mit gleichem Inhalt (SHA-256, optional Byte für Byte), **ähnliche Bilder** (andere Größe, Qualität oder
Format) oder ähnliche Comics. Regeln wie _älteste behalten_, _kürzester Pfad_, _höhere Auflösung_ oder _nicht die mit
„copy“ im Namen_ markieren den Rest; Hardlinks werden als dieselbe Datei erkannt. Prüfe jede Gruppe mit
Vorschaubildern und lösche dann in den Papierkorb, endgültig oder in einen Ordner – jede Kopie wird direkt vorher
nochmals verglichen.

`Alt+Shift+F7` · `Alt+↓` / `Alt+↑` nächste / vorherige Gruppe · macOS: `⌥⇧F7` · `⌥↓` / `⌥↑`

![Ähnliche Bilder: ein Original und seine bearbeitete Kopie nebeneinander als Vorschaubilder, die Liste markiert die kleinere Kopie zum Löschen](docs/screenshots/readme/duplicates.png)

## Speicherbelegung

**Auf einen Blick sehen, was die Platte füllt.**
Analysiere markierte Ordner, den Ordner unter dem Cursor oder das ganze Laufwerk. Die Liste zeigt Größen mit
Anteilbalken, das andere Panel zeichnet Ringe oder Kacheln. Steige mit `Enter` in Ordner ab, liste die größten
Dateien auf, sammle über alle Ordner hinweg, was weg kann, und entferne es mit `F8`.

`Strg+Shift+D` · macOS: `⌘⇧D`

![Speicherbelegung des Home-Ordners: Liste nach Größe mit Anteilbalken und Ringdiagramm; zwei Ordner zum Entfernen markiert](docs/screenshots/readme/disk-usage.png)

## Archive wie Ordner

**ZIP, TAR, 7z und RAR öffnen wie jeden anderen Ordner.**
Drücke `Enter` auf einem Archiv und durchstöbere es; sieh Dateien darin an (`F3`), öffne sie oder kopiere sie heraus.
Packe nach ZIP, 7z, TAR oder TAR.GZ und entpacke – auch mit Passwörtern (ZIP AES/ZipCrypto, 7z, RAR), die nur im
Arbeitsspeicher bleiben. Archive aus fremden Quellen werden als feindlich behandelt: kein Zip-Slip, keine Zip-Bomben.
ZIP, TAR und TAR.GZ lassen sich ändern: Dateien hinein kopieren oder verschieben (`F5`/`F6`, Drag & Drop), Einträge
löschen (`F8`) und Ordner anlegen (`F7`). Das Archiv wird in eine temporäre Datei neu geschrieben und erst ersetzt,
wenn alles fertig ist – unveränderte Einträge bleiben Bit für Bit identisch, ein Abbruch lässt das Original unberührt.
7z und RAR bleiben schreibgeschützt.

`Enter` öffnen · `Alt+F5` packen · `Alt+F9` entpacken · `F5`/`F6`/`F8`/`F7` in oder innerhalb von ZIP/TAR · macOS: `Enter` · `⌥F5` · `⌥F9`

![In „Italy 2026 best of.zip“: Ordner und Fotos des Archivs](docs/screenshots/readme/archives.png)

## FTP-, FTPS- und SFTP-Server

**Dein Webspace als Ordner im Panel.**
Verbinde dich mit FTP-, FTPS- und SFTP-Servern und arbeite damit wie mit lokalen Ordnern: Tabs, Verlauf, Kopieren und
Verschieben in beide Richtungen als Jobs, Löschen, Umbenennen, Betrachten. Passwörter und Schlüssel-Passphrasen liegen
**ausschließlich im System-Schlüsselbund** (macOS-Schlüsselbund, Windows-Anmeldeinformationsverwaltung, Secret Service).
SSH-Hostkeys und FTPS-Zertifikate werden geprüft; unverschlüsseltes FTP wird klar als solches markiert.

`Strg+K` · macOS: `⌘K`

![Das rechte Panel zeigt den Ordner example.org auf dem SFTP-Server „My server“](docs/screenshots/readme/servers.png)

## Betrachter und Schnellansicht

**In Dateien schauen, ohne ein anderes Programm zu öffnen.**
`F3` zeigt Text (mit Suche und Kodierungserkennung), Hex und Bilder. Die Schnellansicht zeigt die Datei unter dem
Cursor im anderen Panel, während du durch die Liste gehst. _Eigenschaften_ zeigen Zeiten, Rechte und Besitzer.

`F3` Ansehen · `Strg+Q` Schnellansicht · `Alt+Enter` Eigenschaften · macOS: `F3` · `⌃Q` · `⌘I`

![Schnellansicht: das linke Panel zeigt das Foto unter dem Cursor des rechten Panels](docs/screenshots/readme/viewer.png)

### Eingebauter Editor

**Eine Textdatei gleich hier ändern.**
Jede Datei öffnet sich in einem eigenen Fenster, in den Farben deines Schemas: Syntaxfarben, Suchen und Ersetzen,
mehrere Cursor, Rückgängig. Kodierung, Zeilenenden, Rechte und Attribute bleiben, wie sie sind – oder du wählst unten
andere. Ändert ein anderes Programm die Datei inzwischen, wird nichts ohne Nachfrage überschrieben. `F4` öffnet weiter
deinen eigenen Editor.

`Strg+F4` · macOS: `⌘F4` · in der Browser-Version: `F4`, in einem Browser-Tab

![Der eingebaute Editor vor dem Hauptfenster in Norton-Blau: docker-compose.yml mit farbiger Syntax](docs/screenshots/readme/editor.png)

## Dateien vergleichen

**Zwei Dateien nebeneinander, Unterschiede in Farbe.**
Zeilennummern, geänderte, hinzugefügte und entfernte Zeilen; Leerzeichen oder Groß-/Kleinschreibung ignorieren; ganze
Datei oder nur die Änderungen, `F7` springt zur nächsten. Binärdateien werden Byte für Byte verglichen – oder übergib
beide Dateien an FileMerge, WinMerge oder Meld.

Markiere zwei Dateien – in einem Panel oder eine je Seite – dann _Datei ▸ Dateien vergleichen…_

![Vergleich von tsconfig.json mit tsconfig.spec.json: drei farbig markierte Unterschiede](docs/screenshots/readme/compare.png)

## Ordner vergleichen und synchronisieren

**Welche Dateien sich unterscheiden – und beide Seiten angleichen.**
`Shift+F2` markiert, was auf der anderen Seite fehlt oder neuer ist (oberste Ebene, wie im Total Commander).
_Datei ▸ Ordner synchronisieren…_ (`Strg+Shift+S` / `⌘⇧S`) vergleicht beide Ordner samt allen Unterordnern – Größe und
Datum mit Toleranz (FAT/SMB: 2 s, optional 1-Stunden-Versatz ignorieren), wahlweise Byte für Byte – und schlägt je
Zeile eine Aktion vor: Kopieren →, Kopieren ←, Löschen, Nichts. Ändere sie mit Pfeiltasten, `Entf` und `Leertaste`,
prüfe die Zusammenfassung und starte. Kopien nutzen temporäre Dateien, Löschungen gehen in den Papierkorb, und nichts,
was sich seit dem Vergleich geändert hat, wird überschrieben. Namen in NFC und NFD (macOS) und – wo das System
Groß-/Kleinschreibung ignoriert – `A.txt` und `a.txt` werden als dieselbe Datei erkannt.

![Ordner synchronisieren: der Foto-Ordner gegen sein Backup, elf Dateien nach rechts und eine nach links zu kopieren](docs/screenshots/readme/sync.png)

## Dateien gruppieren und Ordner aufräumen

**Mit einem Schritt Ordnung in einen unübersichtlichen Ordner bringen.**
_Dateien gruppieren_ verschiebt oder kopiert Dateien in Ordner, die aus ihren Namen entstehen (der Name vor einer
laufenden Nummer, das erste Wort, der Text vor einem Bindestrich, die ersten Buchstaben) – mit Vorschau.
_Ordner aufräumen_ bewertet jeden markierten Ordner – ohne Markierung jeden Ordner innerhalb des angezeigten: ein
_Rückstand_ enthält nur leere Ordner und Beiwerk und geht als Ganzes, ein Ordner mit Inhalt bleibt – und der Dialog
nennt den Grund („3 Dateien · 1,8 GB (.cbr)“). Das Profil _Nur leere Ordner_ ist überall sicher; _Release-Reste_
behandelt auch `.nfo`, `.sfv` und Video-Samples als Beiwerk (ein „Sample“ über 300 MiB ist ein Film und behält seinen
Ordner; `sample-contract.docx` ist ein Dokument und bleibt; Untertitel gehen nur mit einem solchen Rückstand – allein
oder neben einem Film sind sie Inhalt – genauso Bilder eines Releases: die in einem Ordner `Proof` und das wie sein
Ordner benannte; ein Foto-Ordner bleibt); _Eigene_ akzeptiert eigene Namen und Muster wie `*.bak`. Alles geht
standardmäßig in den Papierkorb, jeder Rückstand als ein Eintrag. _Mehrere Ordner anlegen_ erzeugt viele Ordner aus
einer Vorlage.
_Serien nach Staffeln gruppieren_ sammelt die Folgen eines oder mehrerer markierter Serienordner – auch aus
Release-Unterordnern – und kopiert (oder verschiebt) sie nach `S01`, `S02` … auf der anderen Seite, im Serienordner
selbst oder in einem Ordner mit dem Seriennamen, erkennt `S01E01`, `1x01` und Ähnliches; Samples und `.nfo`-Dateien
bleiben außen vor, und nach dem Verschieben können geleerte Release-Ordner in den Papierkorb wandern.

`Alt+G` Gruppieren · `Alt+Shift+G` Serien nach Staffeln · `Strg+Alt+R` Aufräumen · `Strg+F7` Viele Ordner · macOS: `⌥G` · `⌥⇧G` · `⌘⌥R` · `⌘F7`

![Dateien gruppieren: vier Fotos wandern in den Ordner IMG, in einer Vorschau gezeigt](docs/screenshots/readme/organize.png)

![Ordner aufräumen: drei Release-Ordner mit nur .nfo-Dateien und Samples sind Rückstände, die Comics bleiben](docs/screenshots/readme/clean-folders.png)

## Von URLs herunterladen

**Adressen einfügen, den Ordner des linken oder rechten Panels wählen, Herunterladen drücken.**
Files and Folders übergibt jede Adresse an [yt-dlp](https://github.com/yt-dlp/yt-dlp) und zeigt den Download als Task:
Fortschritt je Adresse, Abbrechen (auch des gestarteten `ffmpeg`), _Wiederholen_ für fehlgeschlagene Einträge. Vorlagen
decken die üblichen Fälle ab – _Bestes Video_, _Video bis 1080p (mp4)_, _Nur Audio (mp3)_ – und der Dateiname kommt aus
einer Vorlage mit Vorschau. Während eine Datei eintrifft, zeigt die Liste sie als eine kursive Zeile mit ihrem künftigen
Namen und Fortschrittsbalken – statt der `.part`- und `.ytdl`-Dateien von yt-dlp (Einstellung _Downloads als fertige
Datei anzeigen_). Nur einfache `http`/`https`-Adressen werden akzeptiert, und es gibt kein Feld für freie yt-dlp-Optionen:
das Programm wird direkt gestartet, nie über eine Shell, und schreibt nur in den gewählten Ordner.

yt-dlp ist **nicht Teil von Files and Folders** – installiere es selbst (`brew install yt-dlp ffmpeg deno`,
`winget install yt-dlp.yt-dlp`, `pipx install yt-dlp`); `ffmpeg` wird für Audio und Zusammenführen gebraucht, eine
JavaScript-Laufzeit wie `deno` für YouTube. Der Dialog zeigt, was er gefunden hat. Du bist selbst dafür verantwortlich,
das Recht zum Herunterladen der Inhalte zu besitzen.

`Strg+Alt+U` · macOS: `⌘⌥U`

![Von URLs herunterladen: Zielordner, drei Adressen, von denen eine abgewiesen wird, die Vorlage Bestes Video und die Dateinamen-Vorlage](docs/screenshots/readme/url-download.png)

## Mac aufräumen mit Mole

**Sehen, was ein Aufräumen entfernen würde – bevor etwas entfernt wird.** _(macOS)_
Files and Folders bedient [Mole](https://github.com/tw93/Mole), den quelloffenen Aufräumer `mo clean`. Dessen
Vorschau wird zur Tabelle – Bereich, Pfad, Größe, das Größte zuerst –, darunter Moles Hinweise und Moles eigene
Summe. _Im Panel zeigen_ springt zu einem Eintrag, _Schützen_ trägt ihn in Moles Schutzliste ein. _Aufräumen…_ fragt
noch einmal nach und sagt, was es bedeutet: Mole löscht endgültig und leert den Papierkorb. Der Lauf ist ein Task,
den du abbrechen kannst.

Mole ist **kein Teil von Files and Folders**. Fehlt es, bietet der Dialog die Installation über Homebrew an
(`brew install mole`) – ein Klick, und ohne ihn passiert nichts; Updates bleiben bei Homebrew. Die App benutzt nie
`sudo` und fragt nie nach einem Passwort: System-Caches bleiben unberührt, und auf einem Mac, auf dem `sudo` ohne
Passwort läuft, verweist der Dialog aufs Terminal.

Menü _Commands → Mac aufräumen (Mole)…_ oder die Befehlspalette.

![Mac aufräumen mit Mole: die Vorschau als Tabelle mit Bereich, Pfad und Größe, Moles Hinweisen und Summe und den Knöpfen Im Panel zeigen, Schützen und Aufräumen](docs/screenshots/readme/mole.png)

## Shell-Zeile

**Eine Befehlszeile unter den Panels – im gerade angezeigten Ordner.**
Tippe einen Befehl, drücke `Enter`; die Ausgabe läuft darunter ein, der Verlauf merkt sich deine Befehle.
`Strg+Shift+Enter` fügt die markierten Namen sauber gequotet für deine Shell ein. Für interaktive Programme öffnet
_Terminal hier öffnen_ dein echtes Terminal.

`Shift+F11` · macOS: `⇧F11`

![Die Shell-Zeile mit der Ausgabe von git status im Foto-Ordner](docs/screenshots/readme/shell.png)

## Terminal

**Ein echtes Terminal unter den Panels – für alles, was die Shell-Zeile nicht kann.**
`vim`, `htop`, `ssh` mit Passwortabfrage, ein Pager, Farben: Das Terminal startet deine Shell (zsh, bash, fish;
PowerShell oder cmd unter Windows) im Ordner des aktiven Panels. Mehrere Terminals in Tabs, zwei nebeneinander, Suche
in der Ausgabe, Kopieren und Einfügen. Solange du dort tippst, geht jede Taste an die Shell – `F5` kopiert nichts.
_In den Ordner des aktiven Panels wechseln_ schreibt das `cd` für dich und überlässt das `Enter` dir; das Terminal
wechselt den Ordner eines Panels niemals von selbst. In den Einstellungen lässt es sich abschalten.

`Strg+J` · macOS: `⌘J` blendet es ein und aus, `Strg+Shift+J` · `⌘⇧J` wechselt zwischen Dateiliste und Terminal.

![Zwei Terminals nebeneinander unter den Panels, die Suche hat README zweimal gefunden](docs/screenshots/readme/terminal.png)

## Startermenü

**Dein eigener Starter für Programme, Skripte und Ordner.**
Baue ein Menü mit Untermenüs und gib Einträgen eigene Tastenkürzel. Parameter funktionieren wie im Total Commander:
`%P%N` die Datei unter dem Cursor, `%S` alle markierten Dateien, `%T` der Ordner der anderen Seite. Programme starten
direkt – nie über eine Shell – oder je Eintrag in einem Terminalfenster, das die Ausgabe zeigt und offen bleibt.

`Alt+S` · macOS: `⌥S`

![Das Startermenü: VS Code, GIMP, Terminal hier, Projects, Backup drive und ein Untermenü Scripts](docs/screenshots/readme/starter.png)

## Farbschemata

**Norton-Blau? Papierweiß? Dunkel? Deine Wahl – oder dein eigenes.**
Siebenundzwanzig eingebaute Schemata: die acht klassischen Designs der früheren Versionen (Light, Paper, Bitbucket,
Cypress, Blackboard, Coffee, Combat, Norton) plus modernes Light, Dark, Crimson, Combat 2, G-Man, One Dark, One Dark Vivid, True Dark,
True Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 sowie fünf Rainglow-Schemata (Bold, Earthsong,
Legacy, Heroku, Piggy). _Dem System folgen_ wechselt zwischen einem hellen und einem dunklen Schema. Der Live-Editor
prüft jedes Farbpaar auf WCAG-Kontrast; Schemata lassen sich exportieren und importieren.

_Konfiguration ▸ Farbschema-Editor…_ · `Strg+Alt+Shift+T` nächstes Schema · macOS: `⌘⌃⌥T` · Herkunft und Kontrast-Hinweise: [docs/de/themes.md](docs/de/themes.md)

![Der Farbschema-Editor mit dem gewählten Norton-Schema und bestandener Kontrastprüfung](docs/screenshots/readme/themes.png)

### Farben live bearbeiten

**Draufzeigen, ändern, sofort sehen.**
Ein kleiner Editor in einem eigenen Fenster – die App daneben bleibt, wie sie ist, und zeigt jede Reglerbewegung
sofort. Der **Zeiger** nennt die Farben jeder Fläche, die du anklickst: Text, Hintergrund, Linie. Farbfläche, Regler,
HEX, RGB und HSL, die schon benutzten Farben des Schemas, eine **Pipette** für die App und (macOS, Windows) den ganzen
Bildschirm; der Kontrast wird dabei geprüft. Rückgängig nimmt ganze Züge zurück. Eingebaute Schemata bleiben
unverändert: du arbeitest an einer Kopie.

_Ansicht ▸ Farbschema ▸ Farben live bearbeiten…_ · Zeiger `Strg+Shift+E` · macOS: `⌘⇧E`

![Der Live-Farbeditor neben dem Hauptfenster in Norton-Blau: der Zeiger nennt die Farben der Dateiliste](docs/screenshots/readme/live-colour-editor.png)

Alle siebenundzwanzig Schemata:

![Das Hauptfenster in allen siebenundzwanzig Farbschemata](docs/screenshots/colour-schemes-overview.png)

## Und noch mehr

Kleine Dinge, die jeden Tag Zeit sparen:

- **Schnellfilter je Tab** – tippe `*.jpg -thumb` und die Liste zeigt nur Passendes (`Strg+Alt+F` · `⌘⌥F`);
  versteckte Dateien ein- und ausblenden (`Strg+H` · `⌘⇧.`)
- **Spalten und Ansichten je Tab** – wähle die Spalten der Liste und ihre Reihenfolge (Rechtsklick auf den
  Spaltenkopf oder _Ansicht → Spalten_): Endung, Größe, Geändert, Erstellt, Letzter Zugriff, Rechte, Typ – für beide
  Panels und alle Tabs, Breiten bleiben je Tab erhalten. Jeder Tab zeigt seinen Ordner _vollständig_ (`Strg+F2` · `⌘1`),
  _kurz_ mit den Namen nebeneinander (`Strg+F1` · `⌘2`) oder als _Vorschaubilder_ (`Strg+Shift+F1` · `⌘3`) – derselbe
  Cursor, dieselben Markierungen und Tasten in allen dreien
- **Ordnergrößen** – `Leertaste` auf einem Ordner markiert ihn und berechnet seine Größe, `Alt+Shift+Enter` tut es für
  alle markierten Ordner (abbrechbar, symbolische Links werden nicht verfolgt)
- **Ordnermenü ▾** – Laufwerke mit Dateisystem und freiem Platz, Server, Favoriten (`Strg+D` · `⌘D`) und zuletzt
  besuchte Ordner in einem Menü (`Alt+F1` / `Alt+F2`)
- **Verlauf je Tab** – zurück und vor samt Cursor- und Scrollposition (`Alt+←` / `Alt+→` · `⌘[` / `⌘]`, auch
  Maustasten 4/5)
- **Nach Muster markieren** – _Auswahl erweitern / einschränken_ mit Platzhaltern oder Regex und Ein-Klick-Vorlagen je
  Dateityp (Bilder, Filme, Dokumente …; `Num+` / `Num−`)
- **KI-Agenten (MCP)** – ein MCP-Client auf deinem Rechner (Claude Desktop, Claude Code) sieht Panels und markierte
  Dateien, nutzt Suche, Speicherbelegung, Dubletten und Ordnervergleich und _schlägt_ Kopieren, Verschieben, Umbenennen
  oder Löschen _vor_: der normale Dialog öffnet sich mit der vollständigen Liste, und nichts ändert sich, bevor du dort
  bestätigst. Standardmäßig aus, nur lokal, kein Tool für die Shell oder zum Öffnen von Dateien – siehe [docs/de/mcp.md](docs/de/mcp.md)
- **Bedingt markieren…** – bedingte Auswahl nach Begleitdateien im selben Ordner (z. B. _alle Filme und ihre
  Cover-Bilder, wenn ein Cover existiert_, Filme ohne Cover, RAW ohne JPEG), Vergleich mit dem anderen Panel, Größe,
  Datum/Alter und Namensregeln, mit Live-Vorschau und gespeicherten Vorlagen (`Strg+Alt+S` · `⌘⌥S`)
- **Zwischenablage** – Namen oder vollständige Pfade der markierten Einträge, auch als JSON (`Strg+Alt+N` / `Strg+Alt+C` ·
  `⌘⌥N` / `⌘⌥C`)
- **Kontextmenü**, das zur Auswahl passt (`Shift+F10`), eine Menüleiste mit allen Aktionen – nativ unter macOS
- **Neue Dateien und verschachtelte Ordner** – `Shift+F4` legt eine Datei an, `F7` akzeptiert `a/b/c`, und nach `S01`,
  `S02` schlägt es `S03` vor
- **Privat** – kein Konto, keine Telemetrie, nichts funkt nach Hause; Server-Passwörter liegen im System-Schlüsselbund,
  Archiv-Passwörter nur im Arbeitsspeicher
- **Nach Updates suchen** – fragt GitHub nur dann nach dem neuesten Release, wenn du _Hilfe → Nach Updates suchen…_
  wählst (macOS: App-Menü) oder einmal täglich, falls du es in den Einstellungen einschaltest; die neue Version lädst du
  selbst herunter
- **Mit Blick auf Barrierefreiheit gebaut** – jeder Dialog, jedes Menü und jede Liste funktioniert allein mit der
  Tastatur; ARIA-Rollen und Ansagen sind vorhanden, die App wurde aber noch nicht mit einem Screenreader getestet

Und die größeren Helfer:

- **Attribute ändern** – Berechtigungen (oktal oder bitweise), Windows-Attribute, macOS _versteckt_, Zeiten; für viele
  Einträge gleichzeitig und optional für Ordnerinhalte (`Strg+Shift+F2` · `⌘⇧F2`)
- **Prüfsummen** – SHA-256/SHA-512/SHA-1/MD5-Listen erstellen und prüfen (`sha256sum`-kompatibel)
- **Drag & Drop** zwischen Panels sowie von und zu Finder/Explorer/deinem Dateimanager; mit `Strg+Shift` (`⌘⌥`)
  symbolische Links
- **Bilder aus dem Browser** – ein Bild aus einer Webseite in ein Panel ziehen: es wird heruntergeladen und dort
  gespeichert (macOS; überschreibt nie eine Datei)
- **Automatisches Aktualisieren** – Änderungen durch andere Programme erscheinen in unter einer Sekunde
- **Externe Tools** und _Terminal hier öffnen_ / _Im Finder/Explorer zeigen_ – ohne Shell gestartet
- **Konfigurierbare** Button-Leiste, Dateitypen, Kürzel je Betriebssystem; Einstellungsdialog mit Suche, Export und Import
- **Import aus der Vorgängerversion** (_files-and-folders-mr_): Kürzel, Buttons, Farbschemata, Tools …
- **41 Sprachen** – Bosanski, Català, Čeština, Crnogorski, Cymraeg, Dansk, Deutsch, Eesti, English, Español, Euskara,
  Français, Gaeilge, Galego, Hrvatski, Íslenska, Italiano, Latviešu, Lëtzebuergesch, Lietuvių, Magyar, Malti,
  Nederlands, Norsk, Polski, Português, Română, Shqip, Slovenčina, Slovenščina, Srpski, Suomi, Svenska, Türkçe,
  Ελληνικά, Беларуская, Български, Македонски, Русский, Српски, Українська. Die App folgt der Sprache des Systems oder
  der Wahl in den Einstellungen und wechselt sofort. Die meisten sind maschinell übersetzt und noch nicht von
  Muttersprachlern geprüft – Korrekturen sind willkommen
- Reaktionsschnell bei **langsamen und Netzlaufwerken** (Verzeichnis-Cache, nichts blockiert das Fenster)

Die vollständige Liste mit allen Details steht in [docs/de/features.md](docs/de/features.md).

## Installation

**Version 1.22.0** ist auf der [GitHub-Releases-Seite](https://github.com/krocon/files-and-folders-tauri/releases) verfügbar;
du kannst die App auch selbst bauen (siehe [Entwicklung](#entwicklung)):

| OS      | Minimum                                               | Paket                                     |
| ------- | ----------------------------------------------------- | ----------------------------------------- |
| macOS   | 12 Monterey (Apple Silicon und Intel)                 | `.dmg` (universal)                        |
| Windows | 10 / 11 (x64)                                         | `-setup.exe` (ohne Admin) oder `.msi`     |
| Linux   | WebKitGTK 4.1 – Ubuntu 22.04+, Debian 12+, Fedora 36+ | `.deb`, `.rpm`, `.AppImage`               |

Die macOS-App ist mit einer Apple Developer ID signiert und von Apple notarisiert. Die Windows-Installer sind
**noch nicht signiert**: bei SmartScreen _Weitere Informationen_ → _Trotzdem ausführen_.

### Auf einem Server (Unraid, Docker)

Derselbe Dateimanager für die Shares eines NAS, bedient im Browser: `ghcr.io/krocon/files-and-folders` (amd64, arm64),
erscheint mit jedem Release. Der System-Share ist gesperrt, einzelne Platten sind ausgeblendet, weitere Ordner
lassen sich sperren, Gelöschtes landet in einem `.Recycle.Bin` seines Shares, und ein Passwort ist Pflicht. Anleitung:
[docs/de/unraid.md](docs/de/unraid.md), alle Einstellungen: [docs/server.md](docs/server.md) (englisch).

## Tastenkürzel (Auswahl)

Alle Kürzel lassen sich unter **Tastenkürzel…** (`Strg+Shift+K` / `⌘⇧K`) ändern; die Befehlspalette
(`Strg+Shift+P` / `⌘⇧P`) listet jede Aktion.

| Aktion                                          | Windows / Linux                       | macOS                   |
| ----------------------------------------------- | ------------------------------------- | ----------------------- |
| Ansehen                                         | `F3`                                  | `F3`                    |
| Bearbeiten (Tool `edit`)                        | `F4`                                  | `F4`                    |
| Im eingebauten Editor bearbeiten                | `Strg+F4`                             | `⌘F4`                   |
| Kopieren / Verschieben                          | `F5` / `F6`                           | `F5` / `F6`             |
| Ordner anlegen                                  | `F7`                                  | `F7`                    |
| Löschen (Papierkorb) / endgültig löschen        | `F8` / `Shift+F8`                     | `F8`, `⌘⌫` / `⌘⌥⌫`      |
| Umbenennen in Liste / Dialog                    | `F2` / `Shift+F6`                     | `F2` / `⇧F6`            |
| Mehrfach-Umbenennen                             | `Strg+M`                              | `⌘F6`                   |
| Metadaten anzeigen                              | `Alt+F3`                              | `⌥F3`                   |
| Befehlspalette – Aktionen, Ordner und Dateien   | `Strg+Shift+P`                        | `⌘⇧P`                   |
| Aktionen-Menü ▴ / Startermenü ▴                 | `Alt+A` / `Alt+S`                     | `⌥A` / `⌥S`             |
| Suchen                                          | `Alt+F7`                              | `⌥F7`                   |
| Ordner suchen (Ordner wechseln)                 | `Alt+F10`                             | `⌥F10`                  |
| Ordner vergleichen (markieren) / synchronisieren | `Shift+F2` / `Strg+Shift+S`           | `⇧F2` / `⌘⇧S`           |
| Flache Ansicht (alle Dateien darunter)          | `Strg+B`                              | `⌘B`                    |
| Bilderübersicht (Kacheln, Großansicht)          | `Strg+Shift+I`                        | `⌘⇧I`                   |
| Vollständige / kurze / Vorschaubild-Ansicht     | `Strg+F2`, `Strg+F1`, `Strg+Shift+F1` | `⌘1`, `⌘2`, `⌘3`        |
| Markieren / Markierung aufheben                 | `Leertaste`, `Einfg`                  | `Leertaste`             |
| Bedingt markieren…                              | `Strg+Alt+S`                          | `⌘⌥S`                   |
| Panel wechseln                                  | `Tab`                                 | `Tab`                   |
| Neuer Tab / Tab schließen                       | `Strg+T` / `Strg+W`                   | `⌘⌥T` / `⌘⌥W`           |
| Panels tauschen (mit allen Tabs)                | `Strg+U` (`Strg+Shift+U`)             | `⌘U` (`⌘⇧U`)            |
| Ziel = Quelle / im anderen Panel öffnen         | `Strg+Alt+O` / `Strg+←`, `Strg+→`     | `⌘⌥O` / `⌘⌥←`, `⌘⌥→`    |
| Tab nach links / rechts verschieben             | `Strg+Shift+Bild↑` / `Strg+Shift+Bild↓` | `⌃⇧PgUp` / `⌃⇧PgDn`   |
| Link anlegen                                    | `Strg+Shift+F5`                       | `⌘⇧F5`                  |
| Zum Pfad wechseln                               | `Strg+L`                              | `⌘L`                    |
| Versteckte Dateien ein-/ausblenden              | `Strg+H`                              | `⌘⇧.`                   |
| Schnellansicht                                  | `Strg+Q`                              | `⌃Q`                    |
| Packen / entpacken                              | `Alt+F5` / `Alt+F9`                   | `⌥F5` / `⌥F9`           |
| Serien nach Staffeln gruppieren                 | `Alt+Shift+G`                         | `⌥⇧G`                   |
| Dubletten suchen / nächste, vorherige Gruppe    | `Alt+Shift+F7` / `Alt+↓`, `Alt+↑`     | `⌥⇧F7` / `⌥↓`, `⌥↑`     |
| Eigenschaften / Attribute ändern                | `Alt+Enter` / `Strg+Shift+F2`         | `⌘I` / `⌘⇧F2`           |
| Terminal hier öffnen                            | `Strg+Shift+C`                        | `⌘⇧C`                   |
| Mit Server verbinden                            | `Strg+K`, `Strg+N`                    | `⌘K`, `⌘N`              |
| Shell-Zeile                                     | `Shift+F11`                           | `⇧F11`                  |
| Terminal / Liste ↔ Terminal                     | `Strg+J` / `Strg+Shift+J`             | `⌘J` / `⌘⇧J`            |
| Vollbild                                        | `F11`                                 | `⌃⌘F` (Menü _Fenster_)  |
| Einstellungen                                   | `Strg+,`                              | `⌘,`                    |

Die vollständige Tabelle steht in [docs/de/features.md](docs/de/features.md).

## Anpassung

Alles liegt als JSON im Konfigurationsordner der App und lässt sich direkt in der App bearbeiten:

- **Farben** – Dialog _Farbschemata…_ mit Live-Vorschau; Schemata lassen sich als `<name>.theme.json` exportieren und
  wieder importieren (das alte `--fnf-*`-Format früherer Versionen wird ebenfalls verstanden).
- **Kürzel** – je OS (`macos`, `windows`, `linux`), Überschreibungen in `keymap.json`. Eine Aktion kann mehrere Kürzel
  haben, Tastenfolgen wie `⌃K F6` sind möglich.
- **Externe Tools** – `tools.json`: `program` + `args`-Array mit Platzhaltern wie `{file}`, `{files}`, `{dir}`,
  `{targetDir}`; optional `shortcut`. Beispiel:

  ```json
  { "id": "edit", "label": "Edit", "program": "code", "args": ["{files}"] }
  ```

- **Doppelklick-Aktionen** – Menü _Konfiguration_ oder _Aktionen_ → _Doppelklick-Aktionen…_: Regeln mit Dateimuster,
  optionaler Ja/Nein-Abfrage und Befehl (`*.js` → `node %N`) bestimmen, was ein Doppelklick auf eine passende Datei
  statt des Öffnens tut – mit oder ohne gehaltene Tasten, sodass Shift+Doppelklick `node %N` ausführen kann, während ein
  normaler Doppelklick die Datei weiter öffnet (eine Regel braucht genau ihre Tasten; Markierungen des ersten Klicks
  werden wiederhergestellt). Das Programm läuft im Ordner der Datei, entweder im Hintergrund oder in einem
  Terminalfenster, das seine Ausgabe zeigt und offen bleibt; Dateinamen werden nie zu Shell-Syntax. Jede passende Regel
  erscheint auch im Kontextmenü der Datei (_Ausführen: node %N_) und in der Befehlspalette. Vorinstalliert: `node %N`
  für `*.js *.mjs *.cjs` im Terminalfenster (⌘/Strg+Doppelklick). Der Dialog hat eine eigene Hilfe. Gespeichert in
  `file-actions.json`.
- **Startermenü** – Menü _Start_, die Schaltfläche _Start ▴_ neben _Aktionen ▴_ oder `Alt+S`: eigene Schnellstart-Einträge
  (Programme, Skripte, Ordner, Untermenüs), bearbeitet über _Startermenü ändern…_ und gespeichert in `starter.json`.
  Parameter wie im Total Commander – `%P%N` Datei unter dem Cursor, `%N` Name, `%O`/`%E` Name ohne/nur Endung, `%P`/`%T`
  Ordner der aktiven/anderen Seite, `%S` alle markierten Einträge; jedes Wort ist ein Argument, nichts läuft durch eine
  Shell. Jeder Eintrag kann ein eigenes Kürzel haben.
- **Buttons** – _Button-Konfiguration…_ (Menü _Konfiguration_): je Modifizierer-Satz (ohne, `Shift`, `Strg`/`⌘`, `Alt`)
  die Aktionen der unteren Leiste; geänderte Sätze landen in `buttons.json`.
- **Dateitypen** – _Dateitypen…_: Kategorien mit Endungen, Symbol und Farbe; sie steuern die Dateisymbole und die
  Vorlagen von _Nach Muster markieren_ (`filetypes.json`, das alte `[{label, extensions}]`-Format wird weiter gelesen).
- **Einstellungen** – `settings.json` (Größen, Datumsformat, Zeilenhöhe, Papierkorb, Startordner, Sprache, eigene
  Suchvorlagen …); die gesamte Konfiguration lässt sich als eine Datei exportieren und importieren.
- **Umstieg aus der Vorgängerversion** – _Aus Files and Folders (alt) importieren…_ (Menü _Konfiguration_,
  _Einstellungen ▸ Daten_) liest den `assets`-Ordner von _files-and-folders-mr_ (der Repository-Ordner reicht), zeigt je
  Bereich, was importiert würde, was kollidiert und was nicht übertragbar ist, und behält eine `.bak` jeder geänderten
  Datei.

## Entwicklung

Voraussetzungen: **Node.js** `^22.22.3` / `^24.15.0` / `>=26`, **pnpm** 10 (`corepack enable`), **Rust** stable ≥ 1.90
und die [Tauri-Voraussetzungen](https://v2.tauri.app/start/prerequisites/) für dein Betriebssystem
(macOS: Xcode Command Line Tools; Windows: C++-Build-Tools + WebView2; Linux: `libwebkit2gtk-4.1-dev` und Zubehör).

```bash
git clone https://github.com/krocon/files-and-folders-tauri.git
cd files-and-folders-tauri
pnpm install
pnpm tauri dev        # Angular-Dev-Server (Port 1420) + Desktop-Fenster
```

| Aufgabe                                                | Befehl                                                          |
| ------------------------------------------------------ | --------------------------------------------------------------- |
| Alle Prüfungen (Format, Lint, Tests, Build, Rust)      | `pnpm check`                                                    |
| Frontend-Tests (Vitest)                                | `pnpm test`                                                     |
| Rust-Tests / Clippy                                    | `pnpm rust:test` / `pnpm rust:lint`                             |
| Release-Build (Pakete je OS)                           | `pnpm tauri build`                                              |
| Screenshots jedes Farbschemas × jedes Dialogs          | `pnpm screenshots` ([docs/screenshots.md](docs/screenshots.md)) |
| Die Bilder dieses README                               | `pnpm screenshots:readme`                                       |

Architektur und Regeln: [docs/de/architecture.md](docs/de/architecture.md) und [CLAUDE.md](CLAUDE.md);
Release-Prozess: [docs/de/release.md](docs/de/release.md); was fertig ist und was als Nächstes kommt:
[docs/roadmap.md](docs/roadmap.md) und [docs/feature-parity.md](docs/feature-parity.md).

### Tech-Stack

- **Tauri 2** – schlanke native Hülle, schmale geprüfte Commands, strikte CSP, keine breiten Dateisystem- oder Shell-Plugins
- **Rust** – Verzeichnislisten, Dateioperationen, Job-Engine, Suche, Archive, Watcher, Plattform-Code
- **Angular 22** – Standalone-Komponenten, Signals, zoneless, reines CSS mit Design-Tokens
- **[GuiExpert Table](https://github.com/guiexperttable/mono)** – die Dateiliste und alle Vorschautabellen
- **Font Awesome 4.5** – Symbole

## Geschichte

FnF begann 2016 als mein Spielplatz für Web-Technologien: ein Dateimanager, der im Browser lief, während ein
Node.js-Server die Dateiarbeit erledigte. 2025 habe ich ihn mit NestJS und Angular neu gebaut, und 2026 wurde daraus
eine echte Desktop-App – ein kleines natives Programm, kein lokaler Webserver, kein Browser-Tab.

| Jahr | Projekt                                                                | Stack                                              |
| ---- | ---------------------------------------------------------------------- | -------------------------------------------------- |
| 2016 | [`files-and-folders`](https://www.npmjs.com/package/files-and-folders) | Node.js, Socket.IO, AngularJS – läuft im Browser   |
| 2025 | [files-and-folders-mr](https://github.com/krocon/files-and-folders-mr) | NestJS, Angular 20 – läuft im Browser              |
| 2026 | **files-and-folders-tauri** (dieses Repo)                              | Tauri 2, Rust, Angular 22 – native Desktop-App     |

## Mitwirken

Fehlermeldungen und Ideen sind auf [GitHub](https://github.com/krocon/files-and-folders-tauri/issues) willkommen. Da
sich die App noch schnell bewegt, eröffne bitte vor einem größeren Pull Request ein Issue.

## Lizenz

[MIT](LICENSE) © Marc Kronberg

Drittanbieter-Lizenzen: [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) (vollständige Texte, mit der App ausgeliefert), Übersicht in [docs/licenses.md](docs/licenses.md).
