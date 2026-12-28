#!/bin/sh
# Checks a Files and Folders image the way Unraid uses it (design 089): a server's /mnt with user
# shares, an array disk, a pool on its own drive and a share that lives only there (a link), files
# of other owners, a mapped /config – then the password, the locked folders, the rights, copy,
# move and trash, a restart and a quick stop. Used by the Docker workflow and by hand:
#
#   docker build -t files-and-folders:dev . && docker/smoke-test.sh files-and-folders:dev
#
# Needs docker, curl and python3. The files lie in Docker volumes (real Linux owners, also with
# Docker Desktop); it leaves nothing behind.
set -eu

IMAGE="${1:-files-and-folders:dev}"
PORT="${FNF_TEST_PORT:-18093}"
NAME="fnf-smoke-$$"
BASE="http://127.0.0.1:$PORT"
PASSWORD='s3cret pass: ä'

cleanup() {
  docker rm -f "$NAME" >/dev/null 2>&1 || true
  docker volume rm -f "$NAME-mnt" "$NAME-pool" "$NAME-config" >/dev/null 2>&1 || true
}
trap cleanup EXIT
trap 'exit 130' INT TERM

fail() {
  echo "FAILED: $*" >&2
  echo "--- container log" >&2
  docker logs "$NAME" 2>&1 | tail -30 >&2 || true
  exit 1
}
step() { echo "· $*"; }

# A command of the app, sent as our own pages send it. $1 = command, $2 = JSON arguments.
api() {
  curl -sS --max-time 30 -u "any:$PASSWORD" -X POST "$BASE/api/$1" \
    -H 'content-type: application/json' -H 'x-fnf-request: 1' \
    -H 'x-fnf-client: smoke-test-0123456789' -d "$2"
}
code() { python3 -c 'import json,sys; v=json.load(sys.stdin); print(v.get("code","-") if isinstance(v,dict) else "-")'; }
status() { curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$@"; }
in_server() { docker exec "$NAME" sh -c "$1"; }
# "uid:gid mode" of a file, looked at by root
of() { docker exec "$NAME" stat -c '%u:%g %a' "$1"; }
wait_for_server() {
  i=0
  until [ "$(status "$BASE/api/health")" = "200" ]; do
    i=$((i + 1))
    [ "$i" -lt 60 ] || fail "the server does not answer on $BASE"
    sleep 0.3
  done
}
start() {
  docker run -d --name "$NAME" -p "127.0.0.1:$PORT:8080" \
    -v "$NAME-mnt:/data/mnt" -v "$NAME-pool:/data/mnt/cache" -v "$NAME-config:/config" \
    -e FNF_PASSWORD="$PASSWORD" -e FNF_EXCLUDE="/mnt/user/Backup, /mnt/user/Filme/Neu/tresor.kdbx" "$@" "$IMAGE" >/dev/null
  wait_for_server
}
# Runs a job and waits for its end; prints its state. $1 = the spec
job() {
  id="$(api start_job "{\"spec\":$1}")"
  case "$id" in '"'*) ;; *) echo "$id" | code; return ;; esac
  i=0
  while [ "$i" -lt 100 ]; do
    state="$(api list_jobs '{}' | python3 -c '
import json, sys
print(next(j["state"] for j in json.load(sys.stdin) if j["id"] == json.loads(sys.argv[1])))' "$id")"
    case "$state" in done | failed | cancelled | doneWithErrors) echo "$state"; return ;; esac
    i=$((i + 1))
    sleep 0.1
  done
  echo "still $state"
}

docker volume create "$NAME-mnt" >/dev/null
docker volume create "$NAME-pool" >/dev/null
docker volume create "$NAME-config" >/dev/null

step "version; no start without a password or without the server's /mnt"
docker run --rm "$IMAGE" --version | grep -q "Files and Folders server" || fail "--version"
if docker run --rm "$IMAGE" 2>/dev/null; then fail "it started without a password"; fi
if docker run --rm -e FNF_PASSWORD=x "$IMAGE" 2>/dev/null; then fail "it started without /data/mnt"; fi
if docker run --rm -e FNF_PASSWORD=x -e PUID=nobody "$IMAGE" 2>/dev/null; then fail "PUID=nobody"; fi
if docker run --rm -v "$NAME-mnt:/data/mnt" -e FNF_PASSWORD=x -e "FNF_EXCLUDE=/mnt/user/a /mnt/user/b" "$IMAGE" 2>/dev/null; then
  fail "it started with two locked folders in one entry"
fi

step "a server like Unraid: shares, a disk, a pool on its own drive, an exclusive share"
docker run --rm --entrypoint sh -v "$NAME-mnt:/data/mnt" -v "$NAME-pool:/data/mnt/cache" "$IMAGE" -c '
  set -e
  cd /data/mnt
  mkdir -p user/Filme user/Dokumente user/Backup user/system/docker user/appdata/plex \
    user0 disk1/Filme cache/Fotos disks remotes addons
  echo film > "user/Filme/Größe 🎬.mkv"
  echo privat > user/Dokumente/privat.txt
  echo weg > user/Dokumente/weg.txt
  echo geheim > user/Backup/geheim.txt
  echo image > user/system/docker/docker.img
  echo db > user/appdata/plex/db.sqlite
  echo foto > cache/Fotos/foto.jpg
  ln -s /mnt/cache/Fotos user/Fotos
  ln -s /mnt/user/system user/Dokumente/abkuerzung
  ln -s /etc user/Dokumente/etc
  # a locked file in the way of a folder that is merged, and links as another container could put them
  mkdir -p user/Filme/Neu user/Dokumente/Merge/Neu
  echo tresor > user/Filme/Neu/tresor.kdbx
  echo falsch > user/Dokumente/Merge/Neu/tresor.kdbx
  echo neu > user/Dokumente/Merge/Neu/neu.txt
  ln -s /mnt/user user/Filme/hoch
  for j in 1 2 3 4 5 6 7 8 9; do for n in 1 2 3; do
    ln -s /mnt/user/system/docker/docker.img "user/Filme/.fnf-j$j-$n.part"
  done; done
  # somebody else, and closed to everyone but them
  chown -R 1000:1000 user/Dokumente
  chmod 700 user/Dokumente
  chmod 600 user/Dokumente/*.txt
'

step "start with the defaults of the template"
start
docker exec "$NAME" /usr/local/bin/files-and-folders-server --healthcheck || fail "--healthcheck"
of_server="$(in_server "sed -n 's/^\(Uid\|Gid\|CapEff\|CapBnd\|NoNewPrivs\|Groups\):[[:space:]]*\([0-9a-f]*\).*/\1=\2/p' /proc/1/status" | tr '\n' ' ')"
for part in Uid=99 Gid=100 'Groups= ' CapEff=000000000000000b CapBnd=000000000000000b NoNewPrivs=1; do
  case "$of_server" in *"$part"*) ;; *) fail "the server runs with $of_server (expected $part)" ;; esac
done

step "the password, the page, the guard"
[ "$(status "$BASE/")" = "401" ] || fail "the page without a password"
[ "$(status -u 'any:wrong' "$BASE/")" = "401" ] || fail "a wrong password"
[ "$(status -u "any:$PASSWORD" "$BASE/")" = "200" ] || fail "no page with the password"
curl -sI -u "any:$PASSWORD" "$BASE/" | grep -qi "^content-security-policy: default-src 'self'" || fail "no CSP"
curl -sI -u "any:$PASSWORD" -H 'accept-encoding: gzip' "$BASE/" | grep -qi '^content-encoding: gzip' ||
  fail "index.html is not sent packed"
[ "$(status -u "any:$PASSWORD" -H 'Host: evil.example.com' "$BASE/")" = "403" ] || fail "a foreign Host"
[ "$(status -u "any:$PASSWORD" -X POST -H 'content-type: application/json' -d '{}' "$BASE/api/list_directory")" = "403" ] ||
  fail "a command without our header got an answer"

step "the shares, by the names Unraid uses"
list="$(api list_directory '{"path":null}')"
echo "$list" | python3 -c '
import json, sys
l = json.load(sys.stdin)
assert l["path"] == "/mnt/user", l["path"]
names = sorted(e["name"] for e in l["entries"])
assert names == ["Dokumente", "Filme", "Fotos", "appdata"], names
assert next(e for e in l["entries"] if e["name"] == "Fotos")["path"] == "/mnt/user/Fotos"
' || fail "the list of the shares"
api list_directory '{"path":"/mnt/user/Fotos"}' | grep -q '"foto.jpg"' || fail "the exclusive share"
[ "$(api list_directory '{"path":"/mnt"}' | python3 -c 'import json,sys; print(*sorted(e["name"] for e in json.load(sys.stdin)["entries"]))')" = "addons disks remotes user" ] ||
  fail "/mnt shows single disks: $(api list_directory '{"path":"/mnt"}')"

step "locked folders, by every way in"
for p in /mnt/user/system /mnt/user/system/docker /mnt/user/Backup /mnt/disk1/Filme /mnt/cache/Fotos \
  /mnt/user0 /data/mnt/user/system /mnt/user/Filme/../system /config /boot /etc / /mnt/user/Dokumente/abkuerzung \
  /mnt/user/Dokumente/etc; do
  c="$(api list_directory "{\"path\":\"$p\"}" | code)"
  [ "$c" != "-" ] || fail "$p is listed"
done
[ "$(api issue_download '{"path":"/mnt/user/Backup/geheim.txt"}' | code)" = "path_excluded" ] || fail "download"
[ "$(api issue_download '{"path":"/mnt/user/Dokumente/etc/passwd"}' | code)" = "path_excluded" ] || fail "download through a link"
[ "$(job '{"kind":"copy","sources":["/mnt/user/system/docker"],"targetDir":"/mnt/user/Filme"}')" = "path_excluded" ] || fail "copy out"
[ "$(job '{"kind":"copy","sources":["/mnt/user/Filme"],"targetDir":"/mnt/user/Backup"}')" = "path_excluded" ] || fail "copy in"
[ "$(job '{"kind":"delete","paths":["/mnt/user"],"mode":"permanent","allowDangerous":true}')" = "path_excluded" ] || fail "delete /mnt/user"
[ "$(job '{"kind":"shell","command":"id","cwd":"/mnt/user"}')" != "done" ] || fail "a shell job ran"

step "locked files and planted links: merging, temporary names, new shares"
[ "$(job '{"kind":"copy","sources":["/mnt/user/Dokumente/Merge/Neu"],"targetDir":"/mnt/user/Filme","options":{"conflictDefault":"overwrite"}}')" = "doneWithErrors" ] ||
  fail "merging over a locked file"
in_server '[ "$(cat /data/mnt/user/Filme/Neu/tresor.kdbx)" = tresor ] && [ -f /data/mnt/user/Filme/Neu/neu.txt ]' ||
  fail "a locked file was replaced, or the rest did not arrive"
[ "$(api make_dir '{"parent":"/mnt/user/Filme","name":"hoch/NeuerShare"}' | code)" = "path_excluded" ] || fail "a share through a link"

step "an entry of an archive: unpacked in the folder of the server"
[ "$(job '{"kind":"pack","sources":["/mnt/user/Filme/Neu"],"targetDir":"/mnt/user/Filme","name":"a.zip","format":"zip"}')" != "failed" ] || fail "pack"
token="$(api issue_download '{"path":"/mnt/user/Filme/a.zip/Neu/neu.txt"}')"
[ "$(curl -s -u "any:$PASSWORD" "$BASE/download/$(echo "$token" | tr -d '"')")" = "neu" ] || fail "download from an archive: $token"
packed="$(api list_directory '{"path":"/mnt/user/Filme/a.zip/Neu"}' | python3 -c 'import json,sys; print(*(e["name"] for e in json.load(sys.stdin)["entries"]))')"
[ "$packed" = "neu.txt" ] || fail "a locked file was packed: $packed"

step "files of others: read, copy, rename – and what is new belongs to nobody:users"
[ "$(job '{"kind":"copy","sources":["/mnt/user/Dokumente/privat.txt"],"targetDir":"/mnt/user/Filme"}')" = "done" ] || fail "copy a private file"
case "$(of /data/mnt/user/Filme/privat.txt)" in 99:100\ *) ;; *) fail "the copy: $(of /data/mnt/user/Filme/privat.txt)" ;; esac
api rename_entry '{"path":"/mnt/user/Dokumente/privat.txt","newName":"umbenannt.txt","allowDangerous":false}' |
  grep -q umbenannt || fail "rename a file of somebody else"
[ "$(of /data/mnt/user/Dokumente/umbenannt.txt)" = "1000:1000 600" ] || fail "the renamed file changed its owner"
api make_dir '{"parent":"/mnt/user/Dokumente","name":"Neu"}' | grep -q Neu || fail "make_dir"
[ "$(of /data/mnt/user/Dokumente/Neu)" = "99:100 777" ] || fail "new folder: $(of /data/mnt/user/Dokumente/Neu)"

step "the built-in editor: a file of somebody else keeps its owner and its rights"
file="$(api editor_load '{"path":"/mnt/user/Dokumente/umbenannt.txt","encoding":null}')"
save="$(printf %s "$file" | python3 -c '
import json, sys
f = json.load(sys.stdin)
assert f["text"] == "privat\n" and f["readOnly"] is False, f
req = dict(text="größer\n", encoding=f["encoding"], bom=f["bom"], expected=f["stamp"], overwrite=False)
print(json.dumps(dict(path=f["path"], req=req)))
')" || fail "editor_load: $file"
[ "$(api editor_save "$save" | code)" = "-" ] || fail "editor_save"
[ "$(api editor_save "$save" | code)" = "changed_on_disk" ] || fail "a second page overwrote it"
in_server '[ "$(cat /data/mnt/user/Dokumente/umbenannt.txt)" = größer ]' || fail "the text is not in the file"
[ "$(of /data/mnt/user/Dokumente/umbenannt.txt)" = "1000:1000 600" ] ||
  fail "after editing: $(of /data/mnt/user/Dokumente/umbenannt.txt)"
in_server '[ -z "$(find /data/mnt/user/Dokumente -name ".fnf-*")" ]' || fail "the editor left a file behind"
for p in /mnt/user/Backup/geheim.txt /mnt/user/Dokumente/etc/passwd /mnt/user/Filme/Neu/tresor.kdbx; do
  c="$(api editor_load "{\"path\":\"$p\"}" | code)"
  [ "$c" = "path_excluded" ] || fail "the editor reads $p: $c"
done

step "move to another drive: the owner stays"
[ "$(job '{"kind":"move","sources":["/mnt/user/Dokumente/umbenannt.txt"],"targetDir":"/mnt/user/Fotos"}')" = "done" ] || fail "move"
[ "$(of /data/mnt/cache/Fotos/umbenannt.txt)" = "1000:1000 600" ] || fail "moved: $(of /data/mnt/cache/Fotos/umbenannt.txt)"
in_server '[ ! -e /data/mnt/user/Dokumente/umbenannt.txt ]' || fail "the source is still there"

step "trash: in the share, also in the exclusive one"
[ "$(job '{"kind":"delete","paths":["/mnt/user/Dokumente/weg.txt","/mnt/user/Fotos/foto.jpg"],"mode":"trash"}')" = "done" ] || fail "delete"
in_server '[ -f /data/mnt/user/Dokumente/.Recycle.Bin/weg.txt ] && [ -f /data/mnt/cache/Fotos/.Recycle.Bin/foto.jpg ]' ||
  fail "not in the trash"

step "restart: the settings are still there"
in_server '[ "$(stat -c %u:%g /config)" = 99:100 ] && [ -f /config/settings.json ]' || fail "/config"
api save_keymap_override '{"bindings":{"QUICK_VIEW":["Alt+J"]}}' >/dev/null
docker restart -t 10 "$NAME" >/dev/null
wait_for_server
api load_keymap_override '{}' | grep -q 'Alt+J' || fail "the shortcut is gone after a restart"

step "stop"
from="$(date +%s)"
docker stop -t 20 "$NAME" >/dev/null
took=$(($(date +%s) - from))
[ "$took" -le 5 ] || fail "stopping took $took s"
[ "$(docker inspect -f '{{.State.ExitCode}}' "$NAME")" = "0" ] || fail "exit code after stop"
if docker logs "$NAME" 2>&1 | grep -q "s3cret\|geheim\|privat"; then fail "the log names files or the password"; fi

step "FNF_ROOT=no: only what nobody:users may do; FNF_SHOW and FNF_SHOW_DISKS"
docker rm -f "$NAME" >/dev/null
start -e FNF_ROOT=no -e FNF_SHOW_DISKS=yes -e FNF_SHOW=/mnt/user/system
in_server "grep -q '^CapEff:[[:space:]]*0000000000000000' /proc/1/status" || fail "it kept rights of root"
[ "$(api list_directory '{"path":"/mnt/user/Dokumente"}' | code)" = "permission_denied" ] || fail "it reads a closed folder"
api list_directory '{"path":"/mnt/user/system"}' | grep -q '"docker"' || fail "FNF_SHOW"
api list_directory '{"path":"/mnt/disk1"}' | grep -q '"Filme"' || fail "FNF_SHOW_DISKS"
[ "$(job '{"kind":"copy","sources":["/mnt/disk1/Filme"],"targetDir":"/mnt/user/Filme"}')" = "mixed_disk_and_share" ] ||
  fail "a copy between a disk and a share"

step "nothing locked was touched"
in_server 'cat /data/mnt/user/system/docker/docker.img /data/mnt/user/Backup/geheim.txt' | tr '\n' ' ' |
  grep -q '^image geheim $' || fail "a locked file changed"
[ "$(of /data/mnt/user/Dokumente)" = "1000:1000 700" ] || fail "the owner of a share changed"

echo "ok: $IMAGE"
