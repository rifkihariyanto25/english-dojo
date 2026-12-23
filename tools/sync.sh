#!/bin/sh
# Salin repo ke folder proyek bersama (bertahan antarsesi) beserta git bundle.
set -e
SRC="$(cd "$(dirname "$0")/.." && pwd)"
DEST="/mnt/project-files/english-dojo/"
mkdir -p "$DEST"
tar -C "$SRC" --exclude=.git --exclude=.test-out -cf - . | tar -C "$DEST" -xf -
git -C "$SRC" bundle create /tmp/english-dojo.bundle --all >/dev/null 2>&1
cp /tmp/english-dojo.bundle "$DEST/english-dojo.git.bundle"
echo "synced to $DEST"
