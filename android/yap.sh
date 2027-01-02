#!/bin/bash
# APK üretir. Gerekenler (Ubuntu): apt install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23
# Kullanım: ANAHTAR=/yol/anahtar.jks PAROLA=... android/yap.sh cikti.apk   (anahtar depoya konmaz)
# android/doku-astc/ depoda yok (büyük, araclar/doku3.py üretir); hazır hali APK içinde: unzip -j apk/SonKarargah.apk "assets/oyun/doku/*.astc" -d android/doku-astc
set -e
cd "$(dirname "$0")"; OUT=$(realpath -m "${1:?çıktı yolu}"); T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
J=/usr/lib/android-sdk/platforms/android-23/android.jar
A=$T/assets/oyun; mkdir -p "$A" "$T/sinif" "$T/dex"
cp ../*.js ../index.html ../simge-512.png ek/* "$A"; mkdir "$A/doku"; cp ../doku/[01]*.jpg doku-astc/*.astc "$A/doku"
sed -i 's# integrity="[^"]*" crossorigin="anonymous"##; s#https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js#three.min.js#; s#https://fonts.googleapis.com/css2[^"]*#yazi.css#' "$A/index.html"
! grep -E '(src|href)="https?:' "$A/index.html" || { echo "dış bağlantı kaldı"; exit 1; }
javac -nowarn --release 8 -cp "$J" -d "$T/sinif" $(find src yalniz-derleme -name '*.java')
rm -rf "$T/sinif/android"
dalvik-exchange --dex --min-sdk-version=24 --output="$T/dex/classes.dex" "$T/sinif"
aapt package -f -M AndroidManifest.xml -S res -A "$T/assets" -I "$J" -0 jpg -0 astc -0 woff2 -F "$T/ham.apk" "$T/dex"
zipalign -f 4 "$T/ham.apk" "$T/hizali.apk"
apksigner sign --ks "$ANAHTAR" --ks-pass env:PAROLA --out "$OUT" "$T/hizali.apk"
rm -f "$OUT.idsig"; ls -la "$OUT"
