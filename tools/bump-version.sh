#!/usr/bin/env bash
# Naikkan nomor versi di semua import supaya browser/HP langsung memuat file terbaru setelah update.
set -e
cd "$(dirname "$0")/.."
V=$(date +%Y%m%d%H%M)
sed -i -E "s#(from '\./[a-z0-9-]+\.js)(\?v=[0-9]+)?'#\1?v=$V'#g" js/*.js
sed -i -E "s#(src=\"js/main\.js)(\?v=[0-9]+)?\"#\1?v=$V\"#; s#(href=\"style\.css)(\?v=[0-9]+)?\"#\1?v=$V\"#" index.html
echo "versi: $V"
