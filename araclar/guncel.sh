#!/bin/bash
# Kurulu uygulamaların kendini güncelleme listesi: guncel/ klasörünü üretir ve imzalar.
# pc.sh'den sonra çalışır (PCHTML=guncel/pc.txt araclar/pc.sh ...). Kullanım: ANAHTAR=... PAROLA=... araclar/guncel.sh
set -e
cd "$(dirname "$0")/.."; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; mkdir -p guncel; [ -s guncel/pc.txt ]
sed 's# integrity="[^"]*" crossorigin="anonymous"##; s#https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js#three.min.js#; s#https://fonts.googleapis.com/css2[^"]*#yazi.css#' index.html > guncel/android.txt
! grep -E '(src|href)="https?:' guncel/android.txt guncel/pc.txt
python3 -I - <<'P'
import glob,hashlib,json,re
oz=lambda f:hashlib.sha256(open(f,'rb').read()).hexdigest()
m=open('android/AndroidManifest.xml',encoding='utf8').read();k=int(re.search(r'versionCode="(\d+)"',m)[1]);v=re.search(r'versionName="([\d.]+)"',m)[1]
assert f"const SURUM='{v}'" in open('ui.js',encoding='utf8').read()
t=int(re.search(r'TABAN = (\d+)',open('android/src/com/kizilova/oyun/Guncel.java',encoding='utf8').read())[1]);assert f'guTaban = {t} ' in open('araclar/exe/guncel.go',encoding='utf8').read()
o=[[f,f,oz(f)] for f in sorted(glob.glob('*.js'))+['simge-512.png']]
L={'k':k,'v':v,'taban':t,'android':[['index.html','guncel/android.txt',oz('guncel/android.txt')]]+o,'pc':[['OYNA.html','guncel/pc.txt',oz('guncel/pc.txt')]]+[['oyun/'+a,b,c] for a,b,c in o]}
open('guncel/liste.json','w').write(json.dumps(L,separators=(',',':')))
P
export GP=$(head -c 24 /dev/urandom | base64)
keytool -importkeystore -srckeystore "$ANAHTAR" -srcstorepass:env PAROLA -srcalias oyun -destkeystore "$T/a.p12" -deststoretype PKCS12 -deststorepass:env GP >/dev/null 2>&1
openssl pkcs12 -in "$T/a.p12" -nocerts -nodes -passin env:GP 2>/dev/null | openssl pkey > "$T/a.pem"
openssl dgst -sha256 -sign "$T/a.pem" guncel/liste.json | base64 -w0 > guncel/imza.txt
base64 -d guncel/imza.txt > "$T/i"; openssl dgst -sha256 -verify araclar/exe/acik.txt -signature "$T/i" guncel/liste.json
