# Prompt 082: Mac aufräumen mit Mole – Vorschau, Schützen, Aufräumen, Installation über Homebrew

> **Slug:** `mole-aufraeumen` · **Braucht:** 002 (Aktionen), 005 (Jobs), 011 (`tools.rs`: Start ohne Shell), 021/061
> (Prozessgruppe `platform/process.rs`, Login-`PATH`), 056 (Hauptmenü „Commands“), 057/076 (Dialog-Tasten), 071
> (MCP-Sperre), 078 (Muster „fremdes Programm als Job“) · **Umfang:** M–L · **Nur macOS**
> Lies zuerst `prompts/000-arbeitsweise.md`, dann `prompts/done/078-url-download.design.md` (Sicherheitsmodell,
> Prozess-Start, Fake-Programm im Test) und das Design [082-mole-aufraeumen.design.md](082-mole-aufraeumen.design.md).

## Auftrag (Marc, 22.12.2026)

> „können wir einen UI für den Cleaner 'mole' (https://github.com/tw93/mole) in den commander einbauen?“
> „zuschnitt passt, aber ich hätte gern zusätzlich ein Auto-install von mole, wenn es noch nicht auf dem system ist.“
> „Weg 1: Homebrew“

Eine Oberfläche für **`mo clean`** des Aufräumers Mole: Vorschau ansehen, einzelne Pfade schützen, aufräumen. Fehlt
Mole, bietet der Dialog die Installation über Homebrew an.

## Ausgangslage: Mole (geprüft am 22.12.2026 an 1.53.0 lokal und 1.77.0 im Quelltext)

- Kommandozeilen-Programm `mo` (Bash + Go-Helfer), GPL-3.0, in homebrew-core (`brew install mole`, fertiges Paket,
  keine Abhängigkeiten). Windows und Linux sind bei Mole eigene Zweige – hier nicht Thema.
- `mo clean --dry-run` läuft ohne Terminal, schreibt Text (kein JSON) und die Pfadliste
  `~/.config/mole/clean-list.txt`.
- `mo clean` ohne Terminal: „Running in non-interactive mode“, **keine Rückfrage**, System-Caches werden
  übersprungen, solange keine sudo-Sitzung besteht (Mole versucht `sudo -n`; mit sudo ohne Passwort gelingt das).
- `mo clean` **löscht endgültig** und **leert `~/.Trash`**. Eine Auswahl je Eintrag gibt es nicht (`--select`,
  `--categories`, `--exclude` wurden entfernt); einzige Steuerung ist die Schutzliste `~/.config/mole/whitelist`.

## Ziel

1. Aktion „Mac aufräumen (Mole)…“ im Hauptmenü „Commands“ und in der Palette, nur unter macOS.
2. Dialog mit Vorschau als Tabelle (Bereich, Pfad, Größe), Hinweisen von Mole ohne Pfad und Summe.
3. Je Zeile „Im Panel zeigen“ und „Schützen“ (Eintrag in Moles Schutzliste, danach neue Vorschau).
4. „Aufräumen…“ mit eigener, deutlicher Bestätigung; läuft als Job mit Abbruch.
5. Fehlt Mole: Installation mit einem Klick über Homebrew; ohne Homebrew nur ein Hinweis.

## Nicht in diesem Prompt

sudo/System-Caches, `mo analyze` (gibt es als Speicherbelegung), `mo status`, `mo optimize`, `mo uninstall`,
`mo purge`, `mo installer`, `mo touchid`, Mole aktualisieren oder entfernen, Windows/Linux, MCP.

## Akzeptanzkriterien

- [ ] Unter Windows/Linux gibt es keinen Menüeintrag; in der Palette ist die Aktion „nicht verfügbar“.
- [ ] Mole fehlt, Homebrew da: Dialog bietet „Mit Homebrew installieren“; nach Erfolg startet die Vorschau von selbst.
- [ ] Mole fehlt, Homebrew fehlt: Hinweis mit kopierbarem Befehl und „Projektseite öffnen“, kein Installationsknopf.
- [ ] Vorschau zeigt dieselben Pfade und Größen wie `clean-list.txt` und dieselbe Summe wie Mole.
- [ ] Erkennt der Commander das Format nicht, zeigt er Moles Text unverändert (ohne ANSI) statt einer Tabelle.
- [ ] „Schützen“ einer Zeile: der Pfad steht danach in `~/.config/mole/whitelist`, Moles bisher aktive Muster bleiben
      erhalten, die neue Vorschau enthält die Zeile nicht mehr.
- [ ] „Aufräumen…“ ist erst nach einer Vorschau in diesem Dialog möglich; die Bestätigung nennt „endgültig“ und
      „leert den Papierkorb“; Vorgabe-Knopf ist „Abbrechen“.
- [ ] Abbruch während Vorschau oder Aufräumen beendet Mole samt Kindprozessen; es bleibt kein Prozess übrig.
- [ ] Ein MCP-Client kann keinen der drei Jobs starten; während der MCP-Sperre ist die Aktion vetiert.
- [ ] Der Commander fragt nie nach einem Passwort und startet nichts mit sudo. Meldet Mole Admin-Zugriff (sudo ohne
      Passwort), ist „Aufräumen…“ gesperrt und der Dialog verweist aufs Terminal.
- [ ] Der Papierkorb ist eine Zeile der Vorschau; „Schützen“ dieser Zeile verhindert das Leeren, und die Bestätigung
      warnt dann nicht mehr davor.

## Tests

Siehe Design §6. Der echte Aufräumlauf und eine echte Installation sind Abnahme durch Marc (sie verändern seinen Mac).
