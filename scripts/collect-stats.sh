#!/usr/bin/env bash
# Kennzahlen für den Bereich "In Zahlen" (_data/stats.yml) aus dem Live-System lesen.
#
# Läuft AUF dem Live-Host (ssh pt). Nur lesend, gibt YAML aus, schreibt nichts:
#
#   ssh pt 'bash -s' < scripts/collect-stats.sh
#
# emails     Summe über alle Kundenarchive. Benno hat live ein Archiv pro Kunde; die aktiven
#            stehen als <identifier> in benno.xml (Verzeichnisse im Index ohne Eintrag dort
#            sind Altbestand und per REST nicht abfragbar, sie zählen nicht mit). Je Archiv ein REST-Aufruf
#            POST /search/ im Container benno-rest, ausgewertet wird nur das Feld "found"
#            (Index-Zugriff, keine Mails werden gelesen oder ausgegeben, rund 2-3 s je Archiv).
#            Das Shared Secret wird im Container aus /etc/benno/rest.secret gelesen.
# volume_tb  Größe des EBS-Volumes unter /mnt/data (Kapazität). Kein "du": das Durchlaufen von
#            600 GB dauert ewig und belastet das System. VOLUME_MODE=used nimmt stattdessen die
#            belegte Menge aus "df" (ebenfalls ohne Durchlauf), die aber alles auf dem Volume
#            zählt, nicht nur das Archiv.
set -euo pipefail

CONTAINER="${BENNO_REST_CONTAINER:-benno-rest}"
BENNO_XML="${BENNO_XML:-/mnt/data/benno/live/config/benno.xml}"
INDEX_DIR="${BENNO_INDEX_DIR:-/mnt/data/benno/live/index}"
DATA_MOUNT="${DATA_MOUNT:-/mnt/data}"
REST_USER="${BENNO_REST_USER:-benno2}"
VOLUME_MODE="${VOLUME_MODE:-size}"   # size | used

# --- E-Mails (Summe über alle Archive) ---------------------------------------------------
count_archive() {
  # Archiv konfiguriert, aber noch kein Index-Ordner = es wurde noch nichts archiviert
  if [ ! -d "$INDEX_DIR/$1" ]; then echo 0; echo "# Hinweis: ein Archiv ohne Index-Ordner, zählt als 0" >&2; return; fi
  # Das Secret kommt über eine temporäre .netrc (printf ist eine Shell-Builtin) und steht damit
  # nie in der Prozessliste (ps) des Hosts, anders als bei wget --password.
  docker exec -e ARCHIVE="$1" -e REST_USER="$REST_USER" "$CONTAINER" sh -c '
    umask 077
    d="$(mktemp -d)"
    trap "rm -rf \"$d\"" EXIT
    printf "machine localhost login %s password %s\n" "$REST_USER" "$(cat /etc/benno/rest.secret)" > "$d/.netrc"
    HOME="$d" wget -qO- --timeout=60 --auth-no-challenge \
         --post-data "archive=${ARCHIVE}&query=*:*&filterQuery=(*)&start=0&limit=1" \
         http://localhost:21080/search/' \
  | python3 -c 'import sys,json; print(int(json.load(sys.stdin)["found"]))'
}

emails=0
archives=0
while IFS= read -r name; do
  n="$(count_archive "$name")" || { echo "Abfrage für ein Archiv fehlgeschlagen – Abbruch, damit keine Teilsumme veröffentlicht wird" >&2; exit 1; }
  emails=$((emails + n))
  archives=$((archives + 1))
done < <(grep -o '<identifier>[^<]*</identifier>' "$BENNO_XML" | sed 's/<[^>]*>//g' | sort -u)
echo "# $archives Archive abgefragt" >&2

# --- Volumen -----------------------------------------------------------------------------
if [ "$VOLUME_MODE" = "used" ]; then
  bytes="$(df -B1 --output=used "$DATA_MOUNT" | tail -1 | tr -d ' ')"
else
  bytes="$(lsblk -bdno SIZE "$(findmnt -no SOURCE "$DATA_MOUNT")" | tr -d ' ')"
fi
volume_tb="$(python3 -c "print(round($bytes / 1000**4, 2))")"

# --- Ausgabe -----------------------------------------------------------------------------
cat <<YAML
updated: "$(date +%Y-%m)"
emails: $emails
volume_tb: $volume_tb
YAML
