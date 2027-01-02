# 3B-generals

**Son Karargâh**: tarayıcıda çalışan, C&C Generals tarzında 3 boyutlu strateji oyunu. Çizimler, modeller ve isimler özgündür; EA dosyası içermez.

## Çalıştırma

Derleme gerekmez. Klasörde bir sunucu açıp tarayıcıdan gir:

```
python3 -m http.server 8123
```

Adres: http://localhost:8123 (three.js internetten yüklenir; `index.html` doğrudan dosya olarak açılırsa fotoğraf dokuları gelmez.)

## Android (APK)

Hazır paket: [`apk/SonKarargah.apk`](apk/SonKarargah.apk). İnternetsiz çalışır, Android 7.0 ve üstü gerekir. Yeniden üretmek için `android/yap.sh` (gerekenler dosyanın başında yazar). İmza anahtarı depoda tutulmaz.

## iPad ve iPhone

Safari'de https://3b-generals.bozok8284.workers.dev adresini aç, Paylaş > Ana Ekrana Ekle. Oyun kendi penceresinde açılır, internet gerekir. Sunulan dosyaların listesi `.assetsignore` içindedir.

## PC (exe)

`pc/SonKarargah.exe`: çift tıkla, oyun kendi penceresinde açılır. Kurulum ve internet gerekmez. Exe oyunu `%LOCALAPPDATA%\KizilOva3B` klasörüne açar ve Windows'taki Edge'i (yoksa Chrome) oyun penceresi olarak başlatır. `pc/SonKarargah-PC.zip` içinde exe, kullanım notu ve yedek `OYNA.html` bulunur. İkisini de `araclar/pc.sh` üretir, exe'nin kaynağı `araclar/exe/main.go`.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa ve arayüz görünümü |
| `dunya.js` | Ülkeler ve 31 harita çeşidi |
| `sim.js` | Oyun kuralları, birlikler, rakip zekâsı |
| `gfx.js` | Çizim: modeller, zemin, efektler |
| `agir.js` | Ağır araç modelleri |
| `asker.js` | Asker modelleri |
| `tim.js` | Özel tim araçları ve binaları |
| `yapi.js` | Kepçe ve çelik surlar |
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

Dokular Poly Haven ve ambientCG kaynaklı, CC0 (kamu malı). Ses kayıtlarının kaynakları `ses-kayit.js` dosyasının başında yazar. Müzik: "Clash Defiant", Kevin MacLeod (incompetech.com), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); kayıt `muzik-kayit.js` içinde.

APK içinde three.js (MIT) ve Saira Semi Condensed yazı tipi (SIL OFL 1.1) bulunur.

## 1.78

- Üssüm kalabalık köylerde çok daha akıcı: surlar ve araçlar uzaktan sade modelle çizilir (üçgen sayısı 2,3 milyondan 0,7 milyona), duran surlar ve birlikler her karede yeniden hesaplanmaz (işlemci yükü yarıya iner).
- 120 karelik Android'de köy 120'nin altında kalırsa oyun sırayla üç küçük hafifletme dener, işe yaramayanı geri alır.

## 1.77

- Oyunun tek müziği var: açılışta başlar, menüde ve savaşta aynı parça çalar. Ülke marşları ve kendi marşını seçme kaldırıldı.
- Yeni tanıtım filmi bu müzikle çıktı.

## 1.76

- Üssüm: kampta duran birliğe dokununca yalnız o birlik seçilir, başka birliğe dokunmak ekler. Çift dokunuş o kamptaki aynı türden birlikleri alır.
- Üssüm: son bina ve sur kademeleri koyu siyah yerine açık zırh ve altın renginde.
- Üssüm: birliklerin 8, 20, 35, 50, 70 ve 90. seviyelerde değişen altı görünüşü var.
- Kamp zemininden ot çıkmaz.
- Android ve Windows uygulaması kendini günceller. Değişen dosyaları indirir, imzasını ve özetini denetler, menüdeyken yeni sürüme geçer. Yeni sürüm üç kez açılamazsa paketteki oyuna döner. Liste `araclar/guncel.sh` ile üretilir.

## 1.75

- Üssüm: devriye oyun kapalıyken de sürüyor. Üsse saldıran oyuncu devriyeyi karşısında buluyor (en çok 40 birlik); orada vurulanlar sahibinden eksilmiyor.
- Klan savaşı: lider başka bir klana meydan okur ya da bilgisayar klanıyla savaş açar. 24 saat sürer, herkesin 2 saldırısı vardır, üs başına en iyi yıldız sayılır, kazanan klanda saldıranlar ödül alır.
- Açılışta siyah ekranda oyunun logosu görünüyor.
- İzleyici: sıralamadaki ve klandaki her oyuncunun üssü **Bak** düğmesiyle gezilebiliyor.

## 1.74

- Üssüm: üs yeniden açılınca bazı kampların zemini ve çadırları kaybolmuyor.
- Birliklerin ordugâhına ya da kışlasına dokununca dışarıdaki birlikler yerine dönüyor.
- Yönetici hesabıyla saldırıya basınca oyun kilitlenmiyor.
- Binalar seviye yükseldikçe 12 kez görünüş değiştiriyor: kum torbasından betona, çeliğe, zırha ve altına.
- Seviye yazıları haritada sürekli durmuyor, binaya dokununca görünüyor.
- Ordundaki bütün birlikler haritada görünüyor; ordugâhın içine sıkı düzende diziliyor ve dışarı taşmıyor, kalabalıkta ordugâh bir kare genişliyor.
- Devriye: birlikleri seç, Devriye de, alanı parmağınla çiz; birlikler o alanın çevresinde dolaşıyor.
- Kışla, fabrika ve hava üssüne dokununca kendi birlikleri o pencereden basılıyor.
- Her birliğe en çok 4 ordugâh: biri dolunca sıradakine yerleşiyor, her birinin seviyesi ayrı, seviye yükseldikçe daha çok birlik sığıyor.
- Haritada bir yapıya dokununca açılan penceredeki düğme aynı dokunuşla kendiliğinden basılmıyor.

## 1.73

- Üssüm: klan kurulur, klana katılınır, klan arkadaşları birbirinden asker ister ve gönderir. Klanların da kupa sıralaması var.
- Üssüm: oyuncu ve klan adı sonradan üç kez değiştirilebilir.
- Oyunun sahibi sıralamadan oyuncu yasaklayabilir, Banlılar listesinden geri açabilir. Yasak hesabı ve kullandığı cihazları kapsar; cihaz, geri çevrilemeyen bir özetle tanınır.
- Sunucu gelen her üssü oyunun kurallarıyla denetler: seviye, adet, süre, para ve kupa uydurulamaz.
- Site güvenlik başlıkları ve kitaplık bütünlük denetimi eklendi.

## 1.72

- Üssüm: her birlik türünün kendi kampı var (ordugâh, araç parkı, helikopter pisti). Yetişen birlik oraya yürür; kamp taşınabilir.
- Üssüm: kepçeye dokununca inşa listesi altta açılır, seçilen bina kepçenin yanında belirir.
- Baskın: asker indirilemeyen alan kırmızı çizgiyle görünür, basılı tutup sürükleyince askerler sıra sıra iner, savaştan önce 30 saniye inceleme süresi vardır.
- Baskın: inen birlikler dokunarak ya da kutuyla seçilir, seçilenlere ayrı emir verilir.

## 1.71

- Üssüm: sıralama. Hesabıyla giren oyuncu takma adla katılır, gerçek oyuncuların üssüne baskın yapar, kupa kazanır ya da kaybeder. Saldırıya uğrayan haberini oyunu açınca görür.
- Kayıp en fazla deponun %12'si, binalar zarar görmez, yıldız alınan üs 12 saat kalkanlı kalır.
- Kapalı surun içine asker indirilemez.

## 1.70

- Üssüm: sur parçasına dokununca seçilir; sürüklenir, sıra seçilip taşınır ve çevrilir, sökülen parça seviyesini korur. Yaparken sıradaki parça yanına gelir.
- Üssüm: üç yeni savunma (Alev kulesi, Havan mevzii, Ray topu). Savaş modunda yoktur.
- Üssüm: kurulabilir alan iki katına çıktı (34×34), sur sınırı 230; süre ve baskın dengesi yenilendi.

## 1.69

- Üssüm: üs e-posta hesabına kaydedilir, aynı hesapla başka cihazda açılır (sunucuda `/us`). Ağ yoksa yerel kayıtla sürer.
- Üssüm: basılı tutup taşıma, hepsini topla, iki parmakla çevirme, baskında bütün birliklere hedef gösterme.
- Üssüm: yollar kaldırıldı; kurma düğmelerinin ekranda kalması düzeltildi.

## 1.68

- Yeni mod: **Üssüm**. Kalıcı üs kurma modu; ana menüde ayrı düğmesi, ayrı kaydı (`ko10-us`) var. Savaş modu ve kayıtları değişmedi.
- 14 çeşit bina, seviyeyle görünüşü değişen surlar, 10 çeşit birlik; hepsinin üst sınırı 99. Süreler gerçek saatle, oyun kapalıyken de işler.
- Bilgisayarın hazırladığı üslere 3 dakikalık baskın: yıldız, ganimet, kupa.
- Modun kodu `us.js` içindedir; öbür dosyalarda yalnız küçük bağlantılar vardır.

## 1.67
- Savaş hesabı ve çizim hazırlığı hafifledi (kalabalık savaşta kare süresi yaklaşık dörtte bir kısa)
- Android'de birlik çizim yolu telefonun kendi ölçümüyle seçilir
- FPS yazısında işlemci süresinin dağılımı

## 1.66
- Android yeniden örnekli çizim kullanır; tek emirli çizim yalnız iPad ve iPhone'da

## 1.65
- Dokunmatik cihazda en sade araç modeli; iPad ve iPhone'da üçgen bütçesi (kalabalık savaşta 889 binden 379 bine)
- Hız testi düğmesi kaldırıldı

## 1.64
- Tablet ve telefonda Hız testi düğmesi: bölümleri sırayla kapatıp kareyi neyin uzattığını cihazda ölçer
- Savaş sisi dokusu yalnız değişince gönderilir, dokunmatik cihazda panelin gölge süzgeci kalktı

## 1.63
- Cihaz kareyi kendisi sınırlıyorsa (Düşük Güç Modu) kalite boşuna düşmez, oyun bunu bildirir; FPS yazısı işlemci süresini ve sınırı gösterir
- Düşük kademede ot ve çalılar daha doğal renkte

## 1.62
- Tablet ve telefonda bütün birlikler ve yanık araçlar tek emirle çizilir: kalabalık savaşta çizim emri 614'ten 71'e iner. Desteklemeyen cihaz eski yolla çizer
- Yok edilen araçlar simsiyah değil, isli ve paslı görünür; düşük kademede otlar fosforlu durmaz

## 1.61

- Tablet ve telefonda oyun ağırlaşınca önce zeminin ince detayı kapanıyor, çözünürlük sonra ve kademeli düşüyor. FPS yazısında görüntü kademesi de görünüyor (0 en iyi).

## 1.60

- 60 karelik ekranlarda (iPad ve bazı telefonlar) ağır savaştan sonra düşen görüntü kalitesi yeniden açılıyor; en düşük çözünürlük yükseltildi.

## 1.59

- Önceki savaştaki binaların altındaki toprak lekesi yeni savaşta yerde kalmıyor; leke, araç gölgesi ve tekerlek izi yamaca yatıyor.
- Oyun kendi adresinden açılıyor ve iPad, iPhone ile Android'de ana ekrana eklenip kendi penceresinde çalışıyor.

## 1.58

- Uçak basıldığı hava üssüne ait olur, oraya iner ve orada yüklenir. Üs başına 4 uçak.
- Alan koruyan uçaklar hedefleri paylaşır, hepsi aynı hedefe atmaz.
- Savunma silahları %50 sert vurur, %75 dayanıklıdır; kısa menzillilerin erişimi biraz arttı.

## 1.57

- Fırtına obüsü yeniden çizildi. Obüslerin namlusu ateş ederken kalkar, geri teper, iş bitince iner.
- Helikopter kanat altından sağlı sollu dörtlü roket atar. Uçak ve SİHA füzesi önce düşer, sonra motoru yanıp hızlanır.
- Hava araçlarının canı yaklaşık %60 arttı (kamikaze dronlar aynı).
- Aynı yere art arda düşen füzelerin tozu artık birikmez.

## 1.56

- Alttaki komut paneli yalnız değişen parçasını yeniler, oyun daha akıcı.

## 1.55

- Bilgisayarda savaş kızışınca görüntü yükü birkaç saniyede hafifler, ortalık sakinleşince tam kalite geri gelir.
- Çok birlik aynı anda yürürken oluşan ani takılmalar azaldı.
- Bilgisayarda FPS yazısı işlemci ve ekran kartı süresini de gösterir.

## 1.54

- Kalabalık savaş hızlandı: birlikler yalnız yakınlarına bakar, oyun ağırlaşınca görüntü yükü ve yeni bot askerleri geçici azalır.
- Hava birlikleri daha güçlü ve dayanıklı.
- Vurulan uçak, helikopter ve SİHA yanarak düşer, yere çakılınca patlar.
- İnşaat başlama ve bitme sesleri kısa, kuru metal sesi oldu.

## 1.53

- Bayraklar kumaş gibi: koyu ve mat renk, iplik dokusu, derin kıvrım, uçta sarkma. Araç flamaları küçüldü.
- Uçak ve helikopterler küçüldü, akıcı uçar: hızlanma, fren, yatış ve burun eğimi gerçek hızdan çıkar. SİHA havada durmaz, çevrede döner.
- Savaş uçağı havadayken çizimin hata vermesi giderildi.
- Yedi savunma silahı yeniden modellendi; %35 sert vurur, %30 dayanıklıdır. Birliklerin vuruşu %7 azaldı.
- Bilgisayar ordularının sınırı genişledi, daha çok bina ve asker üretirler.

## 1.52

- Bilgisayar için yeni **Ultra** görüntü kalitesi (menüde "Görüntü kalitesi"): yumuşak gölge, sık çimen, daha ayrıntılı zemin. Çözünürlük ekran kartının gücüne göre ayarlanır.
- Araçlar: köşeler yuvarlatıldı, boya matlaştı, namlu ve jantlar düz koyu boya oldu, parlak bantlar kısıldı.
- Uçak ve helikopterler: pas ve çamur kalktı, solmuş mat boya, is izi ve açık karın geldi.
- Asker ve kara araçları daha yavaş (yaklaşık %20, kamyon %10); uçakların hızı aynı.
- 31 haritada zemindeki tekrar eden kare desen giderildi, karanlık haritalar açıldı, lav yenilendi.
- Patlamalarda koyu duman sütunu ve daha doğal parça izleri; füzeler daha yuvarlak.
- Bilgisayarda savaş içindeki takılmalar azaltıldı.
- Su, sandık, kaya ve sıcak haritaların rengi daha doğal; insansız uçak ve ABD araçları bembeyaz görünmüyor; dronda gerçek pervane.
- Toz ve duman haritanın ışığına uyuyor (gece daha koyu), karda kare kenar görünmüyor.

## 1.51

- Sinematik görünüm: alçak ve ılık güneş, uzun gölgeler, film renkleri, uzakta hafif pus (`SNM`, `isik`, `gunYon`)
- Tepe yamaçları: güneşli yüz aydınlık, arka yüz gölgeli, yumuşak geçişli kaya ve küme küme çalı (zayıf cihazda kaya hesabı kapalı: `cnK`)
- Ana menüde "Görünüm" ayarı: Sinematik / Doğal

## 1.50

- Konvoy düzeni: birlikte yollanan araçlar tek yolu paylaşır, şeridini ve sırasını korur, dar yerde sıraya girer (`konvoyKur`, `kolTik`, `kol`)
- Varışta tanklar öne, uzun menzilliler arkaya park eder, hepsi aynı yöne bakar
- Ağırlık hissi: ağır araç geç kalkar ve geç durur, gövde yaylanır, kule ağırlığına göre döner
- Hareket eden aracın tekerlek ve paletlerinden hafif toz kalkar (`tekToz`)

## 1.49

- Her haritanın kendi üs dizilişi var (`DZL`, `DZN`, `usYer`); yollar, kasabalar, madenler ve kuyular buna göre dağılır
- On bir harita kendi arazi biçimini aldı: tarla çitleri, donmuş ırmak, sıradağ, kanyon duvarları, büyük göller ve öbürleri (`arzS`)
- Tepeler önce yerleşir, arazi çevresine çizilir
- Eski kayıtlar eski yerleşimle açılır (`G.yer`)

## 1.48

- Rakibin gücü seçilen kademeye göre değişir: savunma, ordu sınırı, kepçe, üretim, bina ve başlangıç parası (`KAD`, `planZ`)
- Birlikler daha geniş ve daha çabuk alan açar (`gorM`)
- Yapılar çeyrek kare adımla neredeyse bitişik kurulur, keşif şartı kalktı (`okYer`)
- Hafif yamaca yapı kurulur, altı düzlenir (`duzle`, `G.dz`); rampadaki geçit kapatılamaz (`yanYol`)

## 1.47

- Patlayan araçlar havaya savrulur, takla atar, yere vurunca toz kaldırır (`wreck`, `savrul`)
- Patlama parçaları, enkaz ateşi ve patlama araç boyuna indi
- Nükleer top ve altılı topun mermileri gerçek mermi olarak görünür; altılı top her mermiyi kendi namlusundan atar (`obM`)
- Nükleer top ateş edince büyük duman bulutu; altılı topun dumanı roket rampası gibi
- Çoklu roketatarların roketleri küçüldü
- Kalabalık savaşta patlama ve silah sesleri tek tek duyulur; roket hışırtısı ve rüzgâr uğultusu kalktı (`GOV`, `CAT`)

## 1.46

- Zırhlı araçlar yeniden çizildi: eğimli zırh, modüllü etek, uzun ince namlu (`agir.js`: `prz`, `govde`, `yuksek`, `yeniZirh`)
- Ana tanklar ülkeye göre farklı: Türkiye köşeli kama kule, ABD tarzı geniş ve yassı, Rus tarzı alçak ve yuvarlak
- Obüs, zırhlı taşıyıcı, uçaksavar, kurtarma aracı, ağır tank, çift namlulu tanklar ve nükleer toplar yenilendi
- Araçlarda doğal kamuflaj, çamur, pas, çizik ve asker eşyaları; küçük gömme farlar
- Namlu alevi yeni namluların tam ucundan çıkar (`NUC`)

## 1.45

- 11 yeni harita: Boğaz, Su kalesi, Kaya labirenti, Kraterler, Pirinç tarlaları, Kiraz bahçeleri, Fiyortlar, Lav nehirleri, Zehirli bölge, Antik kent ve Sekiz tepe
- Sekiz tepe: 8 oyuncu, her tepenin tek çıkışı var, kenarları uçurum
- Süzme tepeler üçte bir daha yüksek
- Nükleer füze kalkışında yerden kabaran bulut ve duman sütunu
- Roketin çıktığı yerde duman, patlayan yerde hafif toz bulutu
- Her haritanın yerleşimi kendine özgü: kasaba düzeni, ev türü, para ve kuyu yerleri (`YT`, `KOY`, `yerlesim`)
- Zeminde kabartma ve doğal renk; yapı ve araçlarda daha güçlü kontrast
- Yapılar, araçlar ve askerler bir tık daha küçük
- Hasar alan bina önce delinip islenir, sonra hafif alevle yanar, yıkılınca yarım duvar ve moloz bırakır (`matH`, `hasL`, `yikEk`)
- Uzun, ince, kuyruğu sönen mermi izi; seste duyulan her el için ayrı iz ve namlu alevi

## 1.44

- Her birlik çıkışında çalan tuş gibi ses kaldırıldı
- Yangınların sürekli tekrarlayan "tıs tıs" çıtırtısı kaldırıldı, yalnız derin uğultusu kaldı

## 1.43

- Füzelerin duman izi araçtan hedefe kadar kesintisiz ve ince; kalabalık savaşta da kaybolmaz
- Kamera uzaktayken roket gövdesi de seçilir

## 1.42

- Bütün füzeler küçük bir roket gövdesiyle uçar, alev yalnız arkasından çıkar
- Roketatarlar ateşlerken arkalarını duman sarar

## 1.41

- Yere ateş: bilgisayarda Ctrl basılıyken tıkla, telefonda "Yere ateş" komutu ya da ekran tuşu
- Füzelerin arkasında duman, daha ince alev ve ışık
- Namlu alevi her mermide yanıp söner, yere hafif ışık vurur
- Kısa mermi izleri, merminin değdiği noktada ufak kıvılcım

## 1.40
- Telefonda kamera kolu: sağa sola döndürür, yukarı aşağı bakış açısını eğer, iki kez dokununca ilk haline döner
- Telefonda yürütme kolu: seçili birlikleri ittiğin yöne yürütür, seçim yoksa haritayı kaydırır
- Kolların ve tuşların görünürlüğü ayarlanır, istenirse kapatılır
- Telefonda ekran tuşları: altı tuşa kendi seçtiğin komutu ata (Ayarlar, Ekran tuşları ya da tuşa basılı tut)

## 1.39
- PC'de Tab basılıyken fareyi yukarı aşağı oynatmak kameranın bakış açısını eğer: yukarı daha yatay, aşağı daha tepeden

## 1.38
- PC'de Tab basılıyken fareyi sağa sola oynatmak kamerayı döndürür, Tab'a bir kez basmak açıyı düzeltir

## 1.37
- Oyuna girmek için e-postayla kayıt gerekir

## 1.36
- Oyun ilk açıldığında e-postayla oturum ekranı gelir, bir kez girince 180 gün sormaz
- İlk kez kayıt olan herkes için oyunun sahibine onay postası gider, onaylanmayan internetten oynayamaz
- Giriş kodu gönderilemezse nedeni yazar

## 1.35
- Farklı yerdeki arkadaşınla internetten oyna: 6 haneli oda kodu, e-postayla oturum
- Bağlantı kopunca oyun kendiliğinden yeniden bağlanır
- Aynı Wi-Fi'da oturum gerekmez

## 1.34
- Birliğe çift tıklayınca (telefonda çift dokununca) aynı türün hepsi, tim üyesinde bütün tim seçilir
- Uzaktan ateş eden düşman aracı artık görünür: birliğini vuran araç sisin içinde de olsa birkaç saniye aydınlanır
- Telefonda en uzak bakışta ekran köşesinde kalan birlikler ve ağaçlar da çizilir

## 1.33
- Arkadaşınla oyna: aynı Wi-Fi'da iki cihaz (telefon ve PC karışık), karşılıklı ya da aynı takımda, istenirse bilgisayar ordularıyla. Kod: `ag.js` (eşitleme), `Ag.java` ve `araclar/exe/ag.go` (bağlantı, kapı 47624)
- Çok oyunculu savaşta başlangıç parası sabit 50.000
- Hiç yürümeden vurulan aracın kaybolması düzeltildi

## 1.32
- Tepeler yumuşak eğimli: kaya duvarı yok, her yandan çıkılır, üstüne bina kurulur
- Kayalıklar alçaldı, tepe gibi görünmez

## 1.31
- Haritalar düzleşti: en çok iki çıkılabilen tepe (en büyük boylarda dört), kayalıklar yarıdan aza indi

## 1.30
- Haritalarda tepe ve kayalık daha da azaldı
- Telefonda zemindeki yatay çizgiler giderildi (derinlik tam hassasiyetle okunur); çözünürlük yeni görüntüye göre bir kez yeniden ayarlanır

## 1.29
- Birliğe dokununca yalnız o seçilir; "Aynı tür" ve "Bütün tim" düğmeleri toplu seçer; bilgisayarda Shift ile eklenir

## 1.28
- Görüntü: aşınmış doğal kayalar, doğal kenarlı toprak yollar, belirgin yamaç dokusu, sık çimen, aydınlık araçlar, yeni renk tonu
- Bilgisayarda köşe gölgeleri tam çözünürlükte
- Haritalarda çok daha az tepe ve kayalık

## 1.27
- Menüler ekranın boyuna göre şekil alır; "Savaşı başlat" her cihazda görünür, çentik payı bırakılır, büyük ekranda yazılar büyür

## 1.26
- Mini harita: kontrol ettiğin topraklar ülkenin bayrağıyla loş kaplanır; bina çevresi ve birliklerin geçtiği yerler senin olur, rakip binasının çevresi onundur

## 1.25
- Yollar haritaya göre kuruluyor: kayanın, suyun ve tepelerin çevresinden dolaşır, üsleri, kasabaları, madenleri ve kuyuları birbirine bağlar (31 harita)
- Çıkılabilen tepeler: rampalı toprak yolla tepeye araç ve asker çıkar, üstüne bina kurulur, tepeden kenar kayaların üstünden ateş edilir
- Komutan yalnız saldırı uyarılarında konuşur
- Menüde sürüm numarası
- PC: oyun kendi penceresinde, tam ekran açılır (WebView2), tarayıcı açılmaz; F11 pencere, menüde "Oyundan çık"; önceki kayıtlar taşınır. WebView2 yoksa Edge ya da Chrome ile açılır

## 1.24
- Birlik üretilince komutan artık "hazır" demiyor, yalnız kısa bir bildirim sesi çalar

## 1.23
- Komutan sesi yalnız cihazda Türkçe ses varsa konuşur, cümleler yarıda kesilmez, "hazır" haberleri seyrekleşti, telsiz cızırtısı kalktı
- Ayarlarda komutan sesini kapatma düğmesi
- Ekranda görünmeyen yerdeki savaşın sesi iyice kısıldı

## 1.22
- Sesler birbirine karışmıyor: aynı anda çalan ses sayısı üçte bire indi, bir asker kendi sesinin üstüne yeni seri başlatmıyor
- Nişancı, havan, bombaatar ve alev silahının artık kendi sesi var
- Büyük patlamada küçük silahlar, komutan konuşurken bütün savaş kısılır
- Kamera daha uzağa çıkar; bilgisayarda birlikler uzakta da ayrıntılı çizilir, gölgeler ekranın kenarlarına kadar uzanır

## 1.21
- Araçlar vardıkları yerde birbirinin etrafında dönüp durmuyor: yeri doluysa en yakın boş yerde durur
- "Koru" emrinde de araçlar yerine yerleşip bekler, araçlar daha aralıklı dizilir

## 1.20
- Art arda atılan füzelerin ışığı artık birikmiyor. Işık her karede yeniden ekleniyordu, hızlı bilgisayarda üst üste binip ekranı beyazlatıyordu. Şimdi 30, 60 ve 144 FPS'te aynı
- Art arda patlamalarda parlama kısılıyor
- Füze izi düzgün bir duman şeridi, boncuk boncuk değil
- Duman daha yumuşak, enkaz yanık renkte, turkuaz noktalar kalktı
- Serbest savaşta ordu sınırı ayarı: 120, 240, 360, 480 ya da 600 birlik
- Büyük ordularda oyun hesabı yaklaşık iki kat hızlı

## 1.19

- Silah, top, roket, patlama ve yıkılma sesleri yenilendi: gerçek tüfeklerin açık arazi kayıtları (The Free Firearm Sound Library, CC0) ve OpenGameArt'taki CC0 patlama kayıtları. Betikler: `araclar/ses_malzeme.py`, `araclar/ses-kur.py`.
- Üst üste binebilen atış sayısı artırıldı.
- Kamera sıradan patlamalarda oynamaz, yalnız nükleerde yumuşak salınır; gezinirken küçük tümseklerde hoplamaz (`kamH`).

## 1.18

- Bilgisayarda sahne 2 kata kadar büyük çizilip küçültülür (`keskin`, `ssK`): savaş başında denenir, 90 karenin altına düşürmeyen en keskin ayar kalır.
- Bilgisayarda ayrıntılı modeller daha uzaktan görünür; gölge ve zemin daha keskin.
- Lastik ve palet izleri yumuşak.
- Surlar kayaya, ağaca, binaya ve harita kenarındaki tel örgüye boşluksuz bitişir; en dış kareye de kurulur (`surUzat`).

## 1.17

- Araçlar gerçekçi sürülür (`surus`): gövde yönünde gider, dönerken yavaşlar, hızlanır, frenler; paletli yerinde döner, kısa yolu geri geri alır.
- Bekleyen araç, üstüne gelen dost araca kendi motoruyla çekilip yol verir (`yolAc`, `kenaraCek`). Asker binen araç çekilmez.
- Grup emrinde herkes kendi tarafındaki yeri alır (`dizi`); öndekini takip eder.

## 1.16

- Ağır mermilerin düşeceği yeri gösteren kırmızı halkalar kaldırıldı.

## 1.15

- Duran araçlar yerinden oynamaz: giden araç ve asker çarpıp itmez, etrafından dolanır.
- Patlamalarda beyaz kıvılcım yok; parlama turuncu.

## 1.14

- Askerler binerken ve inerken araçlar yerinde durur; yaya artık aracı itemez, etrafından dolanır.

## 1.13

- Bütün askerler gerçeğe yakın, yumuşak hatlı yeni modellerle çizilir.
- Türkiye'ye Özel Kuvvetler Komutanlığı ve Polis Özel Harekât Daire Başkanlığı geldi. Her biri 17 kişilik tim ve 2 zırhlı araç çıkarır; timler araca biner, iner. Normal askerden yaklaşık 2,6 kat dayanıklı, 1,65-1,8 kat güçlüdür.
- Dozerin yerini kolu çalışan kepçe aldı.
- Çelik sur, burç ve kapı: uçlar sürüklenerek yer seçilir, çizgi ya da kale biçiminde kurulur. Kapı dosta açılır; düşman duvarı yıkmadan geçemez.
- Binalar küçüldü, santral öbürlerinden daha küçük.

## 1.12

- Nükleer top, Altılı top ve balistik füzenin düşeceği yer kırmızı halkayla işaretlenir.
- Uzağa düşen kendi mermin çevresini 5 saniye aydınlatır; patlama karanlık bölgede de görünür.
- Radyasyonun turkuaz noktaları yerine yanan zemin ve kara duman var.

## 1.11

- Araçların arkasındaki antende dalgalanan ülke flaması var; büyük tanklarda iki tane. Araç giderken arkaya savrulur, dururken rüzgâra döner. Yeri her modelde kendiliğinden bulunur (`flaY`).
- Nükleer top, Altılı top ve Komuta tankı artık Süper silah binasını değil Hava üssünü ister; süper silahlar kapalıyken de üretilir.

## 1.10

- Kaya ve tepe artık ateşi keser: düz atan birlik ve taretler tepenin arkasını vuramaz, birlikler görüş açısı bulana kadar yürür. Obüs, roketatar gibi kavisli silahlar üstünden aşar.
- Araçlar gövdeleriyle kayaya girmez, kaya blokları yola taşmaz.
- Yeni logo: dalgalanan Türk bayraklı kale ve önünde oyunun kendi tankları. Kaynağı `araclar/logo` içinde.
- Üç yeni harita boyu: Uçsuz (224), Kıta (264), Dünya (312).

## 1.9

- Oyunun yeni adı Son Karargâh (eskisi Kızıl Ova 3B). Kayıtlar kaybolmasın diye Android paket kimliği ve PC kayıt klasörü eski adıyla kaldı.

## 1.8

- Ayarlar'dan her ülke için kendi marşını seçebilirsin. Dosya yalnız senin cihazında durur, oyunla birlikte dağıtılmaz.
- Patlamalar yeniden yapıldı: içi akkor, dışı isli alev topakları, alev dilleri, savrulan toprak ve yerde toz halkası.
- Uçaklar, helikopterler ve dronlar biraz daha küçük.
- Zor ordudan sonra üç seviye daha: çok zor, acımasız, efsane.
- Savaş başlarken bir an ekranın ortasında uçak ve füze görünmesi düzeltildi.

## 1.7

- Dokuz yeni ağır araç, her ülkede: dörtlü top, zırhlı dörtlü, koca tüp, Grad, füzeli kamyon, çift namlulu tank, komuta tankı, nükleer top, altılı top. Modeller `agir.js` içinde.
- Nükleer mermi düştüğü yerde kısa süre radyasyon bırakır. Nükleer topların destek ayakları durunca iner.
- Savaş menüsünde yıldız güçleri de kapatılabiliyor. Haritadaki yuvarlağa dokununca oyuncu taşınıyor, çıkarılıyor ya da ekleniyor.

## 1.6

- Serbest savaş ekranı: 10 satır, her satırda oyuncu, renk, ordu ve takım; harita önizlemesinde başlangıç yeri seçme.
- 10 orduluk savaş ve 168, 192 boyunda haritalar. Yol bulma adımlara bölündü, kalabalıkta takılma azaldı.
- Süper silah ateşlenirken olan takılma giderildi.
- Binalar biraz küçüldü ve bitişik kurulabiliyor. Bayraklar büyüdü ve dalgalanıyor.
- 1-9 birlik grupları. PC: Shift veya Ctrl ile sayı atar, sayı seçer. Telefon: soldaki düğme.
- Birlikler işaretlenen yere yolda oyalanmadan gider. Eskisi gibi savaşarak ilerlemek için Taarruz açılır.
- Mermi ve füze izleri inceldi.

## 1.5 sürümü

- Savaş uçakları ve helikopterler baştan çizildi: yuvarlak hatlı gövde, gerçek kanat biçimleri, ülkeye göre ayrı tipler; dönüşte yana yatarlar
- Tanklar, zırhlı araçlar, obüsler, Korkut ve kamyonlar baştan çizildi; bütün araçların lastiği, paleti, camı ve farı yenilendi
- Uçak, araç ve askerler küçüldü; namlu ateşi sadeleşti
- Hava düğmesi (`U` tuşu): önce uçakları, sonra helikopterleri, sonra ikisini birden seçer
- Alan koruma: uçakları seç, Koru'ya bas, haritaya dokun. Bölgede döner, gireni vurur, cephanesini doldurup geri gelirler
- Menüde ülke, harita ve diğer seçenekler açılır kutu oldu

## 1.4 sürümü

- 31 harita çeşidi (`dunya.js` içindeki `HAR`): çöl, çayır, nehir, göller, kar, volkan, kanyon, bataklık, takımada, gece ve diğerleri. Su, lav ve buzdan kara birlikleri geçemez, yollar geçit olur
- Harita boyutları 72, 96, 120 ve 144
- 10 ülke (`ULK`): Türkiye, ABD, Rusya, Çin, Almanya, İngiltere, Fransa, Azerbaycan, Pakistan, Güney Kore. Her birinin bayrağı, boyası, birlik adları ve üstünlüğü var
- 8 yeni birlik: hafif tank, ağır tank, tank avcısı, alev tankı, robot araç, balistik füze, makineli, bombacı
- 2 yeni savunma: elektrik kulesi, roket rampası

## 1.2 sürümü

- Dokuz yeni birlik: keskin nişancı, havancı, alevci, sıhhiyeci, zırhlı muharebe aracı, uçaksavar, elektronik harp aracı, kurtarma aracı, kamikaze dron
- Görüntüdeki dalgalanma, kumlanma ve gölge titremesi kaldırıldı; hareketler ekran hızında ara karelerle çizilir
- APK içindeki zemin ve bina dokuları 2048 piksel ASTC biçiminde (tarayıcı sürümü JPEG kullanır)
