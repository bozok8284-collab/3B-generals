# Oda sunucusu

Farklı ağdaki iki oyuncuyu 6 haneli kodla buluşturur. Cloudflare'ın ücretsiz planında çalışır. Oyuncular e-postayla oturum açar; giriş kodunu [Brevo](https://www.brevo.com) gönderir. İlk kez kayıt olan herkes için `GONDEREN` adresine onay postası gider; sahibi onaylamadan o kişi oda açamaz ve katılamaz. E-posta adresi saklanmaz, onay kaydı ve Üssüm modunun üssü adresin özetiyle durur (`/us`). Sıralamaya katılan oyuncu yalnız seçtiği takma ad, seviye, kupa ve üs düzeniyle görünür (`/us-oyuncu`). Klanlar ve üyelerin takma adları da sunucuda durur. Yasak için hesabın kullandığı cihazların özeti tutulur.

Kurulum sayfası iki gizli değer sorar: `BREVO_KEY` (Brevo API anahtarı) ve `GONDEREN` (Brevo'da doğrulanmış gönderen adresi). Bunları depoya yazma.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bozok8284-collab/3B-generals/tree/main/sunucu)

Kurulunca çıkan `https://….workers.dev` adresi `ag.js` içindeki `SUNUCU` değerine yazılır.
