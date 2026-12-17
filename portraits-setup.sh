#!/usr/bin/env bash
# Раскладывает портреты из images/ в public/portraits/ (slug = имя файла в нижнем регистре).
mkdir -p public/portraits
cd images
for f in *.jpg; do
  name="${f%.jpg}"
  case "$name" in TA-*) cp "$f" "../public/portraits/valerian.jpg"; continue;; esac
  lower=$(echo "$name" | tr '[:upper:]' '[:lower:]')
  cp "$f" "../public/portraits/$lower.jpg"
done
echo "portraits ready: $(ls ../public/portraits | wc -l)"
