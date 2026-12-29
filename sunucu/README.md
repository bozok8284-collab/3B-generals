# Oda sunucusu

Farklı ağdaki iki oyuncuyu 6 haneli kodla buluşturur. Cloudflare'ın ücretsiz planında çalışır. Oyuncular e-postayla oturum açar; giriş kodunu [Brevo](https://www.brevo.com) gönderir. E-posta adresi saklanmaz, özeti en çok bir gün durur.

Kurulum sayfası iki gizli değer sorar: `BREVO_KEY` (Brevo API anahtarı) ve `GONDEREN` (Brevo'da doğrulanmış gönderen adresi). Bunları depoya yazma.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bozok8284-collab/3B-generals/tree/main/sunucu)

Kurulunca çıkan `https://….workers.dev` adresi `ag.js` içindeki `SUNUCU` değerine yazılır.
