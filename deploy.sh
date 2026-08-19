#!/usr/bin/env bash
set -e

SOURCE="$HOME/tools/gpt_image_get/"
TARGET="/mnt/c/Users/Danvx/AppData/Local/DevExtensions/gpt_image_get/"

mkdir -p "$TARGET"

rsync -av \
  --delete \
  --exclude '.git' \
  --exclude '.gitignore' \
  "$SOURCE" "$TARGET"

echo "Deployed to $TARGET"