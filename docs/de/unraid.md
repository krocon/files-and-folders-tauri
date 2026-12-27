[English](../unraid.md) · **Deutsch**

# Files and Folders auf Unraid

Unraid® is a registered trademark of Lime Technology, Inc. This application is not affiliated with, endorsed, or
sponsored by Lime Technology, Inc.

> Der Dateimanager als Docker-Container: Er arbeitet auf den Shares des Servers, bedient wird er im Browser. Alles zum
> Server selbst – gesperrte Ordner, Einstellungen, Sicherheit: [`server.md`](../server.md) (englisch).
> **Auf einem echten Unraid-Server noch nicht abgenommen** – was offen ist, zeigt die Checkliste am Ende.

## Installieren

Die Vorlage liegt in [`krocon/unraid-templates`](https://github.com/krocon/unraid-templates).

1. Im Unraid-Terminal auf den Stick legen:

   ```bash
   wget -O /boot/config/plugins/dockerMan/templates-user/my-files-and-folders.xml https://raw.githubusercontent.com/krocon/unraid-templates/main/templates/files-and-folders.xml
   ```

2. Docker-Tab → **Add Container** → **Template** → `files-and-folders` unter „User templates“.
3. Ein **Password** eintragen – das einzige Feld, das du ausfüllen musst. Nimm ein langes: Wer es kennt, kann jede Datei
   in deinen Shares ändern und löschen.
4. **Apply**, dann auf das Icon klicken → **WebUI**. Der Browser fragt nach dem Passwort, der Benutzername ist egal.

| Feld | Im Container | Vorgabe | Bedeutung |
|---|---|---|---|
| WebUI (Port) | `8080` | `8090` | Port der Oberfläche |
| Password | `FNF_PASSWORD` | – | Pflicht |
| Shares (Pfad) | `/data/mnt` | `/mnt` | so lassen, mit dem Zugriffsmodus **Read/Write - Slave** |
| Appdata (Pfad) | `/config` | `/mnt/user/appdata/files-and-folders` | Einstellungen und Cache |
| Excluded folders | `FNF_EXCLUDE` | – | weitere Ordner, die die App nie zeigt und nie anfasst, durch Kommas getrennt: `/mnt/user/Backup, /mnt/user/Privat`. Danach kurz nachsehen, ob sie in der App fehlen – ein Tippfehler steht nur im Protokoll |
| Unlock folders (advanced) | `FNF_SHOW` | – | `/mnt/user/system` |
| Show disks and pools (advanced) | `FNF_SHOW_DISKS` | `no` | `yes` = auch `/mnt/disk1`, `/mnt/cache` … |
| Allowed host names (advanced) | `FNF_ALLOWED_HOSTS` | – | Namen mit Punkt und Proxy-Domains: `tower.fritz.box` |
| Root rights (advanced) | `FNF_ROOT` | `yes` | `no` = nur Dateien, die `PUID:PGID` ändern darf |
| PUID / PGID / UMASK (advanced) | | `99` / `100` / `000` | Besitzer und Rechte neuer Dateien |

## Was sie nicht kaputt machen kann

- Das System des Servers sieht sie nie: Nur `/mnt` ist eingehängt, nicht `/boot` oder `/etc`.
- `/mnt/user/system` (Docker- und VM-Images) und der eigene appdata-Ordner sind gesperrt.
- Einzelne Platten und Pools sind ausgeblendet. Blendest du sie ein, lehnt sie Kopien zwischen Platte und User-Share
  trotzdem ab.
- Ganze Shares und die Ordner deiner Container in `appdata` fragen ein zweites Mal, bevor sie gelöscht, verschoben oder
  umbenannt werden. Halte einen Container an, bevor du seine Dateien änderst.
- Gelöschtes landet in `.Recycle.Bin` des Shares. Das Plugin „Recycle Bin“ leert den Ordner nach seinen Regeln, ohne
  Plugin leerst du ihn selbst.

Alles andere kann sie löschen – dafür ist ein Dateimanager da. Ein Backup ersetzt sie nicht.

## Wenn etwas nicht geht

| Bild | Ursache |
|---|---|
| Container stoppt sofort, Log: `FNF_PASSWORD is not set` | Passwort eintragen |
| `… does not answer to the host name …` | Name mit Punkt: in „Allowed host names“ eintragen |
| „Dieser Ordner ist auf dem Server gesperrt“ | ab Werk oder durch `FNF_EXCLUDE` gesperrt |
| „Keine Verbindung zum Server“ | Container angehalten oder im Update; die Seite macht von selbst weiter |
| Eine später angesteckte Platte erscheint nicht | Zugriffsmodus von „Shares“ muss **Read/Write - Slave** sein; danach den Container neu starten |
| Anmeldung abgelehnt, obwohl das Passwort stimmt | zu viele Fehlversuche: eine Minute warten |

Das Log (Docker-Tab → Icon → **Logs**) nennt Ordner der Einstellungen und Warnungen, nie deine Dateien.

## Einen Stand vor dem Release testen

`latest` und die Versions-Tags erscheinen mit einem GitHub-Release. Für etwas Neueres: Actions → **Docker** → „Run
workflow“ mit „push“ baut den Tag `edge`. Oder selbst bauen und auf dem Server laden:

```bash
docker buildx build --platform linux/amd64 -t files-and-folders:test --load .
docker save files-and-folders:test | gzip > files-and-folders-test.tar.gz      # auf einen Share kopieren
docker load < /mnt/user/…/files-and-folders-test.tar.gz                        # auf Unraid; Repository: files-and-folders:test
```

## Abnahme auf Unraid (offen)

Mit einem Test-Share, nicht mit echten Daten:

- [ ] Die Vorlage erscheint mit allen Feldern; der Container wird „healthy“; **WebUI** öffnet die App.
- [ ] `/mnt/user` zeigt die Shares, auch exklusive (das sind Links); `system` fehlt.
- [ ] Kopieren, Verschieben und Umbenennen im Test-Share; neue Dateien gehören `nobody:users` und sind über SMB änderbar.
- [ ] Eine gelöschte Datei liegt in `.Recycle.Bin` des Test-Shares; in `/mnt/user` ist kein neuer Ordner.
- [ ] Eine große Kopie läuft bei geschlossenem Browser weiter und ist beim nächsten Öffnen wieder da.
- [ ] Eine über SMB abgelegte Datei erscheint von selbst in der Liste.
- [ ] Eine bei laufendem Container angesteckte USB-Platte erscheint unter `/mnt/disks`.
- [ ] Geöffnet und in Ruhe gelassen, weckt die App keine schlafende Platte.
- [ ] Tempo: Liste eines großen Ordners, Kopie zwischen zwei Shares.
