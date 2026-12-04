#!/bin/bash
# usage: media.sh SRC_DIR OUT_DIR
set -e
SRC=$1; OUT=$2
for f in "$SRC"/*.mp4 "$SRC"/*.gif; do
  n=$(basename "${f%.*}")
  # full video: max 1280 wide, no audio, faststart
  ffmpeg -y -v error -i "$f" -an -vf "scale='min(1280,iw)':-2,fps=30,format=yuv420p" -c:v libx264 -preset veryfast -crf 27 -movflags +faststart "$OUT/$n.mp4"
  # card preview: 640 wide, first 8s
  ffmpeg -y -v error -t 8 -i "$f" -an -vf "scale=640:-2,fps=24,format=yuv420p" -c:v libx264 -preset veryfast -crf 30 -movflags +faststart "$OUT/$n-preview.mp4"
  # poster frame
  ffmpeg -y -v error -ss 1 -i "$f" -frames:v 1 -vf "scale='min(1280,iw)':-2" -c:v libwebp -quality 78 "$OUT/$n.webp"
  echo "done $n"
done
