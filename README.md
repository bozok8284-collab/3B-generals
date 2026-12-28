# 3B-generals

**Kızıl Ova 3B**: tarayıcıda çalışan, C&C Generals tarzında 3 boyutlu strateji oyunu. Çizimler, modeller ve isimler özgündür; EA dosyası içermez.

## Çalıştırma

Derleme gerekmez. Klasörde bir sunucu açıp tarayıcıdan gir:

```
python3 -m http.server 8123
```

Adres: http://localhost:8123 (three.js internetten yüklenir; `index.html` doğrudan dosya olarak açılırsa fotoğraf dokuları gelmez.)

## Android (APK)

Hazır paket: [`apk/KizilOva3B.apk`](apk/KizilOva3B.apk). İnternetsiz çalışır, Android 7.0 ve üstü gerekir. Yeniden üretmek için `android/yap.sh` (gerekenler dosyanın başında yazar). İmza anahtarı depoda tutulmaz.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa ve arayüz görünümü |
| `sim.js` | Oyun kuralları, birlikler, rakip zekâsı |
| `gfx.js` | Çizim: modeller, zemin, efektler |
| `ui.js` | Menü, dokunma, komutlar, kayıt |
| `bolum.js` | Bölümler ve seviyeler |
| `ses.js`, `ses-kayit.js`, `muzik.js` | Sesler ve müzik |
| `doku/` | Zemin, kaya ve bina dokuları |
| `android/`, `apk/` | Android uygulaması ve hazır paket |
| `goruntuler/` | Ekran görüntüleri |
| `araclar/` | Doku ve ses üreten betikler, testler |
| `onceki-oyunlar/` | Daha önceki iki 2B deneme |

`araclar/` içindeki betikler ilk yazıldıkları geçici klasörün yollarını kullanır. Başka bir makinede çalıştırmadan önce yolları düzeltmek ve kaynak dokuları, sesleri yeniden indirmek gerekir.

## Kaynaklar

Dokular Poly Haven ve ambientCG kaynaklı, CC0 (kamu malı). Ses kayıtlarının kaynakları `ses-kayit.js` dosyasının başında yazar.

APK içinde three.js (MIT) ve Saira Semi Condensed yazı tipi (SIL OFL 1.1) bulunur.

## 1.2 sürümü

- Dokuz yeni birlik: keskin nişancı, havancı, alevci, sıhhiyeci, zırhlı muharebe aracı, uçaksavar, elektronik harp aracı, kurtarma aracı, kamikaze dron
- Görüntüdeki dalgalanma, kumlanma ve gölge titremesi kaldırıldı; hareketler ekran hızında ara karelerle çizilir
- APK içindeki zemin ve bina dokuları 2048 piksel ASTC biçiminde (tarayıcı sürümü JPEG kullanır)
