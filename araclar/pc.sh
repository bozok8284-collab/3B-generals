#!/bin/bash
# PC paketi: internetsiz, kurulumsuz tek exe ve onu taşıyan zip. Kullanım: araclar/pc.sh pc/SonKarargah-PC.zip
set -e
cd "$(dirname "$0")/.."; OUT=$(realpath -m "${1:?çıktı yolu}"); T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
K="$T/Son-Karargah"; mkdir -p "$K/oyun/doku" "$(dirname "$OUT")"; cp *.js simge-512.png android/ek/* "$K/oyun"
python3 - "$K" <<'P'
import sys,base64,glob,os,re
K=sys.argv[1];s=open('index.html',encoding='utf8').read()
s=re.sub(r' integrity="[^"]*" crossorigin="anonymous"','',s)
s=s.replace('<img src="simge-512.png"','<img src="oyun/simge-512.png"')
s=s.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js')
s=re.sub(r'https://fonts\.googleapis\.com/css2[^"]*','oyun/yazi.css',s)
# tarayıcı diskten açılan sayfada fetch'e izin vermez: dokular betik olarak gelir
L=''
for f in sorted(glob.glob('doku/*.jpg')):
    n=os.path.basename(f)
    open(f'{K}/oyun/doku/{n}.js','w').write(f"DOKU['doku/{n}']='{base64.b64encode(open(f,'rb').read()).decode()}'")
    L+=f'<script src="doku/{n}.js"></script>'
s=re.sub(r'<script src="(?!http)',r'<script src="oyun/',s.replace('<script src="three.min.js">',"<script>const DOKU={};{const f=window.fetch;window.fetch=(u,o)=>{const v=DOKU[u];if(!v)return f(u,o);delete DOKU[u];const b=atob(v),a=new Uint8Array(b.length);for(let i=0;i<a.length;i++)a[i]=b.charCodeAt(i);return Promise.resolve(new Response(new Blob([a],{type:'image/jpeg'})))}}</script>"+L+'<script src="three.min.js">'))
assert not re.search(r'(src|href)="https?:',s)
open(K+'/OYNA.html','w',encoding='utf8').write(s)
open(K+'/OKU.txt','w',encoding='utf-8-sig').write(open('araclar/pc-oku.txt',encoding='utf8').read().replace('\n','\r\n'))
P
# tek dosyalık exe: oyun içine gömülür (gerekenler: go, go-winres)
KOD=$(grep -oP 'versionCode="\K[^"]+' android/AndroidManifest.xml); SUR=$(grep -oP 'versionName="\K[^"]+' android/AndroidManifest.xml); E="$T/exe"; cp -r araclar/exe "$E"
[ -z "$PCHTML" ] || cp "$K/OYNA.html" "$PCHTML" # kendini güncelleme listesi için (guncel.sh)
(cd "$K" && zip -qr9 "$E/paket.zip" OYNA.html oyun)
(cd "$E" && "${WINRES:-go-winres}" simply --arch amd64 --icon "$OLDPWD/android/res/mipmap-xxxhdpi/simge.png" --manifest gui --product-name "Son Karargah" --file-description "Son Karargah" --product-version "$SUR" --file-version "$SUR" && GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -trimpath -ldflags "-H windowsgui -s -w -X main.surumKod=$KOD" -o "$T/SonKarargah.exe" .)
cp "$T/SonKarargah.exe" "$(dirname "$OUT")/SonKarargah.exe"
P="$T/paket/Son-Karargah"; mkdir -p "$P/exe acilmazsa"; cp "$T/SonKarargah.exe" "$K/OKU.txt" "$P/"; cp -r "$K/OYNA.html" "$K/oyun" "$P/exe acilmazsa/"
rm -f "$OUT"; (cd "$T/paket" && zip -qr9 "$OUT" Son-Karargah); ls -la "$(dirname "$OUT")"
