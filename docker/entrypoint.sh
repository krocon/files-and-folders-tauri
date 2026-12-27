#!/bin/sh
# Start of the Files and Folders container (design 089 E6).
#
# A file manager for a whole server has to work with files of every owner. It does so without
# being root: the server runs as PUID:PGID – what it creates belongs to that user, on Unraid
# 99:100 (nobody:users) – and keeps exactly three of root's rights: read and write past the file
# rights (DAC_OVERRIDE), change the rights and times of files it does not own (FOWNER), and give
# a moved file its old owner back (CHOWN). Everything else is given up for good.
# FNF_ROOT=no takes these three away as well.
#
# Nothing below /data is ever touched here.
set -eu

SERVER=/usr/local/bin/files-and-folders-server
PUID="${PUID:-99}"
PGID="${PGID:-100}"
UMASK="${UMASK:-000}"
FNF_ROOT="${FNF_ROOT:-yes}"
CONFIG="${FNF_CONFIG_DIR:-/config}"

refuse() {
  echo "Files and Folders cannot start: $1" >&2
  exit 2
}

# what needs no server: --version, --help, --healthcheck
if [ "$#" -gt 0 ]; then
  exec "$SERVER" "$@"
fi

for id in "$PUID" "$PGID"; do
  case "$id" in
    '' | *[!0-9]*) refuse "PUID and PGID must be numbers (PUID=$PUID, PGID=$PGID)" ;;
  esac
  [ "${#id}" -le 9 ] || refuse "PUID and PGID are too big (PUID=$PUID, PGID=$PGID)"
done
case "$UMASK" in
  '' | *[!0-7]*) refuse "UMASK must be octal, e.g. 000 (UMASK=$UMASK)" ;;
esac
[ "${#UMASK}" -le 4 ] || refuse "UMASK must be octal, e.g. 000 (UMASK=$UMASK)"
case "$FNF_ROOT" in
  [Yy][Ee][Ss] | [Tt][Rr][Uu][Ee] | 1) rights='-all,+dac_override,+fowner,+chown' ;;
  [Nn][Oo] | [Ff][Aa][Ll][Ss][Ee] | 0) rights='-all' ;;
  *) refuse "FNF_ROOT must be yes or no (FNF_ROOT=$FNF_ROOT)" ;;
esac
umask "$UMASK"

if [ "$(id -u)" != 0 ]; then
  # started with `--user`: Docker decided who the server is
  exec "$SERVER"
fi

# the settings belong to the user of the server; only when the owner differs, and never through
# a link: the folder may lie in a share others can write to
if [ -L "$CONFIG" ]; then
  refuse "$CONFIG is a link"
fi
mkdir -p "$CONFIG"
if [ "$(stat -c '%u:%g' "$CONFIG")" != "$PUID:$PGID" ]; then
  chown -Rh -P "$PUID:$PGID" "$CONFIG"
fi

# no entry in /etc/passwd is needed; HOME must not be root's
export HOME="$CONFIG"
exec setpriv --reuid "$PUID" --regid "$PGID" --clear-groups --no-new-privs \
  --bounding-set "$rights" --inh-caps "$rights" --ambient-caps "$rights" "$SERVER"
