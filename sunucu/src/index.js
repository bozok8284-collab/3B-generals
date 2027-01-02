// Son Karargâh oda sunucusu: farklı ağdaki iki oyuncuyu 6 haneli kodla buluşturur, iletileri birinden öbürüne taşır.
// Oda açmak ve katılmak için e-postayla oturum gerekir: adrese 6 haneli giriş kodu gider, doğruysa oyunun
// sahibine (GONDEREN) onay postası düşer. Sahibi onaylayınca imzalı anahtar verilir; onay aynı linkten geri alınabilir.
// E-posta adresi saklanmaz, onay kaydı ve Üssüm modunun üssü adresin özetiyle durur; sıralamaya katılan yalnız seçtiği takma adla görünür. Savaş kaydedilmez. Cloudflare Workers + Durable Objects (ücretsiz plan yeter).
import { DurableObject } from "cloudflare:workers";
import { AGIR, odul, bicim, kirp, vakit } from "./kural.js";

const EN = 4 << 20; // bir iletinin en büyük boyu

const GUN = 864e5, OTURUM = 180 * GUN;
const yaz = new TextEncoder();
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const coz = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const ozet = async (s) => b64(await crypto.subtle.digest("SHA-256", yaz.encode(s)));
const hesap = (ortam, ad) => ortam.HESAP.get(ortam.HESAP.idFromName(ad));
let ANA = null; // her istekte yeniden sorulmaz
const imza = async (ortam) => ANA || (ANA = await crypto.subtle.importKey("raw", coz(await hesap(ortam, "genel").anahtar()), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]));

// imzalı belge: n = ne için (o: oturum, b: onay bekleyen, y: sahibin onay linki); biri öbürünün yerine geçmez
async function belge(ortam, n, e, sure) {
  const g = b64(yaz.encode(JSON.stringify({ n, e, s: Date.now() + sure })));
  return g + "." + b64(await crypto.subtle.sign("HMAC", await imza(ortam), yaz.encode(g)));
}
async function belgeBak(ortam, n, t) {
  try {
    const [g, i] = String(t).split(".");
    if (!(await crypto.subtle.verify("HMAC", await imza(ortam), coz(i), yaz.encode(g)))) return null;
    const o = JSON.parse(new TextDecoder().decode(coz(g)));
    return o.n === n && o.s > Date.now() ? o.e : null;
  } catch { return null; }
}
// yapıştırırken araya giren boşluk ve tırnak sorun olmasın
const temiz = (x) => String(x || "").replace(/[\s"']/g, "");
const kisi = async (ortam, e) => hesap(ortam, "e:" + (await ozet(e)));
const sahip = (ortam, e) => e === temiz(ortam.GONDEREN).toLowerCase();
const onayli = async (ortam, e) => sahip(ortam, e) || (await (await kisi(ortam, e)).onay()) === "evet";
const kac = (x) => x.replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");

/* yasak: sahibin yasakladığı hesap ("ban" kararı) ve o hesabın kullandığı cihazlar. Cihaz, oyunun gönderdiği numaranın özetiyle tanınır.
   Yasaklı hesap başka cihazdan denenirse o cihaz da yasaklanır. Sahibin kendi hesabı ve cihazı yasaklanamaz */
const YASAK = "Bu hesap oyundan yasaklandı", YASAKC = "Bu cihaz oyundan yasaklandı";
const cihaz = async (c) => (/^[\w-]{16,80}$/.test(String(c || "")) ? "c:" + (await ozet(String(c))) : "");
// boş döner ya da girememe nedeni: { oturum, hata, ban }
async function engel(ortam, e, c) {
  const kim = await kisi(ortam, e), h = await cihaz(c);
  if (sahip(ortam, e)) { if (h) await kim.cihazEk(h); return null; }
  const o = await kim.onay();
  if (o === "ban") { if (h) await cihazYasakla(ortam, kim, h, "e:" + (await ozet(e))); return { oturum: 1, ban: 1, hata: YASAK }; }
  if (h) { if (await hesap(ortam, h).banli()) return { oturum: 1, ban: 1, hata: YASAKC }; if (o === "evet") await kim.cihazEk(h); }
  return o === "evet" ? null : { oturum: 1, hata: "Oturumun kapanmış" };
}
async function cihazYasakla(ortam, kim, h, yer) {
  if ((await (await kisi(ortam, temiz(ortam.GONDEREN).toLowerCase())).cihazlar()).includes(h)) return;
  await kim.cihazEk(h); await hesap(ortam, h).banEk(yer);
}
const dusur = async (ortam, kim) => { const o = await kim.oyuncu(); if (o) { if (o.kl) await klanlar(ortam).cik(o.kl, o.id); await liste(ortam).sil(o.id); await kim.oyuncuYaz(null); } return o; };
async function yasakla(ortam, yer, ad) {
  const kim = hesap(ortam, yer);
  await kim.onayVer("ban");
  const o = await dusur(ortam, kim);
  for (const h of await kim.cihazlar()) await cihazYasakla(ortam, kim, h, yer);
  await hesap(ortam, "us-ban").yasakYaz(yer, { id: b64(crypto.getRandomValues(new Uint8Array(9))), ad: (o && o.ad) || ad, t: Date.now() });
}
async function yasakAc(ortam, yer, karar) {
  const kim = hesap(ortam, yer);
  await kim.onayVer(karar);
  for (const h of await kim.cihazlar()) await hesap(ortam, h).banSil(yer);
  await hesap(ortam, "us-ban").yasakYaz(yer, null);
}

// gönderir; olmazsa nedenini döndürür
async function postala(ortam, kime, konu, metin, html) {
  const anahtar = temiz(ortam.BREVO_KEY);
  if (!(await hesap(ortam, "genel").izin(280, GUN))) return "Bugünlük posta hakkı doldu, yarın dene";
  const r = await fetch(ortam.POSTA_URL || "https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": anahtar, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ sender: { name: "Son Karargâh", email: temiz(ortam.GONDEREN) }, to: [{ email: kime }], subject: konu, textContent: metin, ...(html ? { htmlContent: html } : {}) }),
  }).catch(() => null);
  return r && r.ok ? "" : neden(r, anahtar);
}

// posta gitmediyse sebebini kısa ve anahtarı ele vermeden söyler
async function neden(r, anahtar) {
  if (!r) return "Posta hizmetine ulaşılamadı, sonra yeniden dene";
  const m = (await r.text().catch(() => "")).toLowerCase(), son = " (" + r.status + ")";
  console.log("posta gitmedi", r.status);
  if (/ip address|unrecogni[sz]ed ip/.test(m)) return "Brevo sunucunun IP adresini engelliyor: Brevo'da Authorized IPs korumasını kapat" + son;
  if (r.status === 401) return (anahtar.startsWith("xsmtpsib-") ? "BREVO_KEY yanlış: SMTP anahtarı girilmiş, API anahtarı gerekli" : anahtar.startsWith("xkeysib-") ? "Brevo anahtarı kabul etmedi: eksik kopyalanmış ya da silinmiş olabilir" : "BREVO_KEY yanlış: xkeysib- ile başlamalı") + son;
  if (/activat|suspend|not yet|validat/.test(m) && r.status === 403) return "Brevo hesabı henüz posta göndermeye açılmamış" + son;
  if (/sender/.test(m)) return "GONDEREN adresi Brevo'da doğrulanmamış" + son;
  if (r.status === 402 || r.status === 429) return "Brevo'nun posta hakkı dolmuş, sonra dene" + son;
  return "Brevo postayı göndermedi" + son;
}

async function giris(istek, ortam, yol) {
  let q;
  try { const m = await istek.text(); if (m.length > 1500) throw 0; q = JSON.parse(m); } catch { return { hata: "İstek anlaşılamadı" }; }
  if (yol === "/durum") {
    const e = await belgeBak(ortam, "b", q.b);
    if (!e) return { son: "Onay isteğinin süresi doldu, yeniden kayıt ol" };
    const g = await engel(ortam, e, q.c);
    if (g && g.ban) return { son: g.hata };
    if (await onayli(ortam, e)) return { t: await belge(ortam, "o", e, OTURUM) };
    return (await (await kisi(ortam, e)).onay()) === "hayir" ? { son: "Kayıt isteğin kabul edilmedi" } : { bekle: 1 };
  }
  const e = String(q.e || "").trim().toLowerCase();
  if (e.length > 120 || !/^[^\s@<>",;:]+@[^\s@<>",;:]+\.[a-z]{2,}$/.test(e)) return { hata: "E-posta adresi doğru görünmüyor" };
  if (!temiz(ortam.BREVO_KEY) || !temiz(ortam.GONDEREN)) return { hata: "Sunucuda posta ayarı eksik" };
  // cihaz numarası göndermeyen eski sürüm yeni oturum açamaz
  if (!(await cihaz(q.c))) return { hata: "Oyunu güncelle, sonra yeniden dene" };
  const g = await engel(ortam, e, q.c);
  if (g && g.ban) return { hata: g.hata };
  const kim = await kisi(ortam, e);
  if (yol === "/dogrula") {
    if (!(await kim.kodBak(String(q.k || "")))) return { hata: "Kod yanlış ya da süresi dolmuş" };
    if (await onayli(ortam, e)) return { t: await belge(ortam, "o", e, OTURUM) };
    if ((await kim.onay()) === "hayir") return { hata: "Kayıt isteğin kabul edilmedi" };
    // sahibine aynı kişi için günde en çok bir posta
    if (await kim.sorulsun()) {
      const link = new URL(istek.url).origin + "/onay?y=" + (await belge(ortam, "y", e, 365 * GUN));
      const h = await postala(ortam, temiz(ortam.GONDEREN), "Son Karargâh: " + e + " oynamak istiyor",
        e + " internetten oynamak istiyor.\n\nOnaylamak ya da reddetmek için aç:\n" + link + "\n\nBu postayı saklarsan aynı linkten kararını sonra değiştirebilirsin.",
        "<p><b>" + kac(e) + "</b> internetten oynamak istiyor.</p><p><a href=\"" + link + "\" style=\"display:inline-block;padding:12px 22px;background:#7a1f12;color:#fff;text-decoration:none;border-radius:4px\">Onayla ya da reddet</a></p><p>Bu postayı saklarsan aynı linkten kararını sonra değiştirebilirsin.</p>");
      if (h) { await kim.sorulmadi(); return { hata: h }; }
    }
    return { bekle: 1, b: await belge(ortam, "b", e, 30 * GUN) };
  }
  // posta yağdırılmasın: bağlantı başına ve adres başına sınır
  const ip = hesap(ortam, "i:" + (await ozet(istek.headers.get("CF-Connecting-IP") || "")));
  if (!(await ip.izin(10, 36e5)) || !(await kim.izin(5, 36e5))) return { hata: "Çok fazla kod istendi, bir saat sonra dene" };
  const kod = await kim.kodYap();
  const h = await postala(ortam, e, "Son Karargâh giriş kodun: " + kod, "Giriş kodun: " + kod + "\n\nKod 10 dakika geçerli. Bunu sen istemediysen bu postayı yok say.");
  return h ? { hata: h } : { tamam: 1 };
}

// Üssüm kaydı: {t} okur, {t,v,d} yazar. v, istemcinin elindeki son sürüm; başka cihaz arada yazdıysa ezilmez, yenisi geri verilir
const US_EN = 9e4, ACILIS = Date.UTC(2027, 0, 1); /* Üssüm bu günden eski olamaz */
function usDogru(d, yon) {
  const o = (x) => x && typeof x === "object" && !Array.isArray(x), s = (x, a, b) => Number.isInteger(x) && x >= a && x <= b, yer = (q) => o(q) && s(q.x, 0, 47) && s(q.y, 0, 47);
  return o(d) && d.v === 1 && Array.isArray(d.b) && d.b.length < (yon ? 400 : 80) && d.b.every((b) => yer(b) && /^[a-z]{2,3}$/.test(b.k) && s(b.l, 0, 99)) && d.b.some((b) => b.k === "hq") && Array.isArray(d.s) && d.s.length <= (yon ? 1300 : 300) && d.s.every((q) => yer(q) && s(q.l, 1, 99)) && o(d.or) && o(d.bl) && Array.isArray(d.kuy) && d.kuy.length < 500 && ["p", "y", "ku", "z"].every((k) => Number.isFinite(d[k]) && d[k] >= 0);
}
async function usKayit(istek, ortam) {
  let q;
  try { const m = await istek.text(); if (m.length > US_EN) throw 0; q = JSON.parse(m); } catch { return { hata: "Kayıt anlaşılamadı" }; }
  const e = await belgeBak(ortam, "o", q && q.t);
  if (!e) return { oturum: 1, hata: "Oturumun kapanmış" };
  { const g = await engel(ortam, e, q.c); if (g) return g; }
  // yönetici: oyunun sahibi (GONDEREN). Üssünde sınır yoktur; bunu yalnız sunucu söyler, istekle verilemez
  const kim = await kisi(ortam, e), yon = sahip(ortam, e), ek = yon ? { yon: 1 } : {};
  if (!(await kim.hiz())) return { hata: "Çok sık istek, biraz bekle" };
  if (q.d === undefined) return { ...(await kim.usOku()), ...ek };
  if (!usDogru(q.d, yon) || !Number.isInteger(q.v)) return { hata: "Kayıt bozuk" };
  if (!yon) {
    const n = await kim.usSon();
    // sürüm tutmuyorsa kayıt zaten yazılmaz, yenisi geri verilir
    if ((n ? n.v : 0) !== q.v) return kim.usYaz(q.v, "");
    const t = Date.now(), ilk = (t - Number(ortam.ACILIS || ACILIS)) / 1000, once = n && JSON.parse(n.d), gec = n ? (t - n.t) / 1000 : ilk;
    let neden = bicim(q.d), yeni = !once;
    // başka cihazda sıfırdan kurulmuş üs hesaba geçebilir, ama haftada bir kez
    if (!neden && !vakit(q.d, once, gec)) { if (once && vakit(q.d, null, ilk) && (await kim.degisim())) yeni = true; else neden = "süre"; }
    if (neden) return { hata: "Kayıt oyunun kurallarına uymuyor (" + neden + ")", kural: 1 };
    kirp(q.d, yeni ? null : once, yeni ? ilk : gec);
  }
  const r = await kim.usYaz(q.v, JSON.stringify(q.d), Number.isInteger(q.d.gs) ? q.d.gs : 0);
  // sıralamaya katılmış oyuncunun üssü listede de tazelenir
  if (r.tamam) { const o = await kim.oyuncu(); if (o) await liste(ortam).koy(o.id, ozetU(q.d)); }
  return { ...r, ...ek };
}

/* ---------- oyuncular arası baskın ----------
   Katılan oyuncu takma adıyla görünür; adresi, adresin özeti ve hesabın yeri dışarı verilmez, oyuncular birbirini rastgele bir numarayla tanır.
   Savunanın kaydına dokunulmaz: sonuç onun gelen kutusuna (usGel) yazılır, oyunu açınca kendi cihazı işler. */
const SAAT = 36e5, KALKAN = 12 * SAAT, ARA = 6 * SAAT, PAY = 0.12;
const liste = (ortam) => hesap(ortam, "us-liste");
const ozetU = (d) => ({ hq: d.b.find((b) => b.k === "hq").l, ku: Math.round(d.ku), p: d.p, y: d.y, f: /^[a-z]{2,9}$/.test(d.f) ? d.f : "turk", b: d.b.filter((b) => b.l > 0).map(({ k, x, y, l }) => ({ k, x, y, l })), s: d.s.map(({ x, y, l }) => ({ x, y, l })), dv: devriye(d), ...ordugah(d) });
/* devriye: oyuncu yokken de üssünde gezer, saldırana karşı savaşır. Elindeki birlikten fazlası yazılamaz, en çok DEV birlik */
const DEV = 40, tam = (x, a, b) => Number.isInteger(x) && x >= a && x <= b, sayi = (x, a, b) => Number.isFinite(x) && x >= a && x <= b;
function devriye(d) {
  const A = [], kal = { ...d.or };
  let n = DEV;
  for (const g of Array.isArray(d.dv) ? d.dv.slice(0, 20) : []) {
    if (!g || !sayi(g.x, 0, 48) || !sayi(g.y, 0, 48) || !sayi(g.r, 0, 20) || !g.n || typeof g.n !== "object") continue;
    const q = {};
    for (const k in g.n) { if (!Object.hasOwn(AGIR, k) || !tam(g.n[k], 1, 1e5)) continue; const c = Math.min(g.n[k], kal[k] || 0, n); if (c > 0) { q[k] = c; kal[k] -= c; n -= c; } }
    if (Object.keys(q).length) A.push({ x: +g.x.toFixed(2), y: +g.y.toFixed(2), r: +g.r.toFixed(2), n: q });
  }
  return A;
}
/* izleyicinin gördüğü ordugâhlar, birlik sayıları ve seviyeleri */
function ordugah(d) {
  const or = {}, bl = {}, og = [];
  for (const k in AGIR) { if (tam(d.or[k], 1, 1e6)) or[k] = d.or[k]; if (tam(d.bl[k], 1, 99)) bl[k] = d.bl[k]; }
  if (d.og && typeof d.og === "object") for (const o of Object.values(d.og).slice(0, 60)) if (o && Object.hasOwn(AGIR, String(o.u)) && /^og[abcABC]$/.test(o.k) && tam(o.x, 0, 47) && tam(o.y, 0, 47)) og.push({ u: o.u, k: o.k, x: o.x, y: o.y, l: tam(o.l, 1, 99) ? o.l : 1 });
  return { or, bl, og };
}
const HAK = 3, SINIRSIZ = 999, AD = /^[\p{L}\d][\p{L}\d _.-]{1,13}$/u;
/* klan: bütün klanlar tek nesnede durur. Üye, oyuncu numarasıyla ve takma adıyla yazılır; "yer" dışarı verilmez */
const klanlar = (ortam) => hesap(ortam, "us-klan");
const UYE = 30, ISTE = 2 * SAAT;
/* klan savaşı: liderlerden biri meydan okur, öbürü kabul edince başlar. İki yandan eşit sayıda oyuncu katılır, herkesin SVH saldırısı vardır,
   her üsten alınan en iyi yıldız sayılır. Savaş baskını kimseden ganimet, kupa ya da kalkan götürmez. Rakip bilgisayar klanı da olabilir */
const SVS = 24 * SAAT, SVH = 2;
const puan = (w, n) => { const E = {}; for (const v of w.v) if (v.yan === n && v.t <= Date.now() && v.z !== undefined) { const e = E[v.h]; if (!e || v.z > e.z || (v.z === e.z && v.y > e.y)) E[v.h] = { z: v.z, y: v.y }; } return E; };
const topla = (E) => { const L = Object.values(E); return { z: L.reduce((a, e) => a + e.z, 0), y: L.reduce((a, e) => a + e.y, 0) }; };
/* dışarı verilen savaş: hesap yeri (yer) ve bilgisayarın ileride yapacağı saldırılar çıkarılır */
const savasG = (w, kl) => {
  const n = w.k[0].id === kl ? 0 : 1, t = Date.now(), yan = (i) => { const E = puan(w, 1 - i), T = topla(puan(w, i)), N = w.k[1 - i].u.length; return { id: w.k[i].id, ad: w.k[i].ad, z: T.z, y: Math.round((T.y / N) * 100), u: w.k[i].u.map((u) => ({ id: u.id, ad: u.ad, hq: u.hq, kal: Math.max(0, SVH - w.v.filter((v) => v.a === u.id && v.t <= t).length), e: E[u.id] ? { z: E[u.id].z, y: Math.round(E[u.id].y * 100) } : null })) }; };
  return { id: w.id, s: w.s, bot: w.bot, biz: yan(n), on: yan(1 - n) };
};
async function klanIs(q, ortam, kim, ben, yer, yon) {
  const K = klanlar(ortam), L = liste(ortam), id = String(q.id || "");
  const git = async (kl) => { const { kl: _, ...o } = ben; await kim.oyuncuYaz(kl ? { ...o, kl } : o); ben = kl ? { ...o, kl } : o; };
  // kupalar sıralamadan gelir, klanın kupası üyelerinin toplamıdır
  const durum = async () => {
    for (const o of await K.svBit()) await hesap(ortam, o.yer).gelEkle(o.g);
    const [H, P] = await Promise.all([K.hepsiK(), L.kupalar()]);
    if (ben.kl && !H.some((k) => k.id === ben.kl && k.u.some((u) => u.id === ben.id))) await git(null);
    const ad_ = (i) => (H.find((x) => x.id === i) || {}).ad, TK = (x) => (x.tk || []).filter((m) => m.t + SVS > Date.now() && ad_(m.id));
    const S = H.map((k) => ({ id: k.id, ad: k.ad, gz: k.gz || 0, sv: k.sv ? 1 : 0, mey: TK(k).some((m) => m.id === ben.kl) ? 1 : 0, n: k.u.length, ku: k.u.reduce((n, u) => n + (P[u.id] ? P[u.id].ku : 0), 0) })).sort((a, b) => b.ku - a.ku || b.n - a.n).slice(0, 100);
    const k = H.find((x) => x.id === ben.kl), w = k && k.sv ? await K.savas(k.sv) : null;
    return { ben: ben.id, S, g: await kim.gelenler(), k: k && { id: k.id, ad: k.ad, hak: yon ? SINIRSIZ : HAK - (k.adn || 0), bas: k.bas, gz: k.gz || 0, son: k.son || null, tk: TK(k).map((m) => ({ id: m.id, ad: ad_(m.id), n: H.find((x) => x.id === m.id).u.length })), sv: w && savasG(w, k.id), u: k.u.map((u) => ({ id: u.id, ad: u.ad, b: u.b, ku: P[u.id] ? P[u.id].ku : 0, hq: P[u.id] ? P[u.id].hq : 1 })), is: k.is.filter((x) => x.t + ISTE > Date.now()).map(({ id, kap, dol, t }) => ({ id, kap, dol, t, s: t + ISTE })) } };
  };
  let r = null;
  if (q.i === "kkur" || q.i === "kgir") {
    if (ben.kl && (await K.uyeMi(ben.kl, ben.id))) return { hata: "Önce bulunduğun klandan ayrıl" };
    const u = { id: ben.id, ad: ben.ad, yer, b: 0 };
    if (q.i === "kkur") {
      const ad = String(q.ad || "").trim().replace(/\s+/g, " ");
      if (!AD.test(ad)) return { hata: "Klan adı 2 ile 14 harf arası olsun, yalnız harf ve rakam" };
      r = await K.kur(b64(crypto.getRandomValues(new Uint8Array(9))), ad, u);
    } else r = await K.gir(id, u);
    if (!r.hata) await git(r.id);
  } else if (q.i === "klan") r = {};
  else if (!ben.kl) return { hata: "Bir klanda değilsin" };
  else if (q.i === "kcik") { await K.cik(ben.kl, ben.id); await git(null); r = {}; }
  else if (q.i === "kad") {
    const ad = String(q.ad || "").trim().replace(/\s+/g, " ");
    if (!AD.test(ad)) return { hata: "Klan adı 2 ile 14 harf arası olsun, yalnız harf ve rakam" };
    r = await K.adDeg(ben.kl, ben.id, ad, yon);
  } else if (q.i === "kat") r = await K.at(ben.kl, ben.id, id);
  else if (q.i === "kiste") { const P = await L.kupalar(); r = await K.iste(ben.kl, ben.id, yon ? SINIRSIZ : 4 + Math.floor(((P[ben.id] || {}).hq || 1) / 4), yon); }
  else if (q.i === "kver") {
    if (!Object.hasOwn(AGIR, String(q.k))) return { hata: "Bu birlik gönderilemez" };
    const d = (await kim.usOku()).d;
    if (!d || !(d.or[q.k] > 0)) return { hata: "Bu birlikten elinde yok" };
    r = await K.ver(ben.kl, ben.id, id, AGIR[q.k]);
    // p, g, ku, y, z: 1.71 ve 1.72 haberi baskın sanıp kaydı bozmasın
    if (!r.hata) await hesap(ortam, r.yer).gelEkle({ as: q.k, ad: ben.ad, p: 0, g: 0, ku: 0, y: 0, z: 0, t: Date.now() });
  } else if (q.i === "kmey") r = await K.meydan(ben.kl, ben.id, id);
  else if (q.i === "kred") r = await K.meyRed(ben.kl, ben.id, id);
  else if (q.i === "kkab" || q.i === "kbot") {
    await durum(); // biten savaş varsa önce kapanır
    r = await K.svKur(ben.kl, ben.id, q.i === "kbot" ? null : id, await L.kupalar());
  } else if (q.i === "ksor" || q.i === "ksav") {
    await durum();
    const h = await K.svHedef(ben.kl, ben.id, id, q.i === "ksav");
    if (h.hata) return h;
    const o = h.bot ? { ad: h.ad, hq: h.hq, bot: h.bot } : await L.ussu(id);
    if (!o) return { hata: "Bu oyuncu sıralamadan ayrılmış, üssü görünmüyor" };
    if (q.i === "ksor") return { ...o, kal: h.kal };
    const no = b64(crypto.getRandomValues(new Uint8Array(12)));
    const s = await K.svBasla(ben.kl, ben.id, id, no);
    if (s.hata) return s;
    await kim.baskinYaz({ r: no, id, sv: h.w, p: 0, y: 0, ku: 0, kay: 0, t: Date.now() });
    return { r: no, p: 0, y: 0, ku: 0 };
  } else return { hata: "İstek anlaşılamadı" };
  return r.hata ? r : durum();
}
async function oyuncular(istek, ortam) {
  let q;
  try { const m = await istek.text(); if (m.length > 2000) throw 0; q = JSON.parse(m); } catch { return { hata: "İstek anlaşılamadı" }; }
  const e = await belgeBak(ortam, "o", q && q.t);
  if (!e) return { oturum: 1, hata: "Oturumun kapanmış" };
  { const g = await engel(ortam, e, q.c); if (g) return g; }
  const yer = "e:" + (await ozet(e)), kim = hesap(ortam, yer), L = liste(ortam), ben = await kim.oyuncu(), yon = sahip(ortam, e), hak = async () => (yon ? SINIRSIZ : HAK - (await kim.adSay()));
  if (!(await kim.hiz())) return { hata: "Çok sık istek, biraz bekle" };
  if (yon && ["ban", "banlar", "banac"].includes(q.i)) {
    const Y = hesap(ortam, "us-ban");
    if (q.i === "ban") { const y = await L.yeri(String(q.id || "")); if (!y || y === yer) return { hata: "Bu oyuncu artık listede değil" }; await yasakla(ortam, y, "Oyuncu"); }
    if (q.i === "banac") { const y = (await Y.yasaklar()).find((x) => x.id === q.id); if (y) await yasakAc(ortam, y.yer, "evet"); }
    return { b: (await Y.yasaklar()).map(({ id, ad, t }) => ({ id, ad, t })) };
  }
  if (q.i === "liste") return { ben: ben && ben.id, ad: ben && ben.ad, hak: await hak(), l: ben ? await L.hepsi(ben.id, yon) : [] };
  if (q.i === "ad") {
    const ad = String(q.ad || "").trim().replace(/\s+/g, " ");
    if (!AD.test(ad)) return { hata: "Ad 2 ile 14 harf arası olsun, yalnız harf ve rakam" };
    const k = await kim.usOku();
    if (!k.d) return { hata: "Üssün henüz kaydedilmemiş, birazdan yeniden dene" };
    const id = (ben && ben.id) || b64(crypto.getRandomValues(new Uint8Array(9)));
    // ilk ad sayılmaz; sonradan değiştirmek için üç hak vardır, sıralamadan çıkıp girmek hakkı yenilemez
    const once = await kim.adOnce(), yeni = once && once !== ad;
    // hakkı bitmişken eski adını başkası almışsa yenisini seçebilir
    if (yeni && !yon && (await kim.adSay()) >= HAK && (ben || (await L.adBos(once, id)))) return { hata: "Ad değiştirme hakkın bitti" + (ben ? "" : ", eski adını yaz: " + once) };
    if (!(await L.adBos(ad, id))) return { hata: "Bu ad alınmış, başka bir ad yaz" };
    await kim.oyuncuYaz({ ...ben, id, ad });
    await kim.adYaz(ad, yeni && !yon);
    if (ben && ben.kl && yeni) await klanlar(ortam).uyeAd(ben.kl, id, ad);
    await L.koy(id, { ...ozetU(k.d), ad, yer });
    return { ben: id, ad, hak: await hak(), l: await L.hepsi(id, yon) };
  }
  if (!ben) return { hata: "Önce sıralamaya katıl" };
  if (q.i === "cik") { if (ben.kl) await klanlar(ortam).cik(ben.kl, ben.id); await L.sil(ben.id); await kim.oyuncuYaz(null); return { tamam: 1 }; }
  if (String(q.i)[0] === "k") return klanIs(q, ortam, kim, ben, yer, yon);
  const id = String(q.id || "");
  // izleyici: kalkan ve bekleme süresi aranmaz, üsse dokunulmaz
  if (q.i === "izle") return (await L.ussu(id)) || { hata: "Bu oyuncu artık listede değil" };
  if (q.i === "gor" || q.i === "basla") {
    const r = await L.saldir(ben.id, id, q.i === "basla", yon);
    if (r.hata || q.i === "gor") return r;
    await kim.baskinYaz({ r: r.r, id, p: r.p, y: r.y, ku: r.ku, kay: r.kay, t: Date.now() });
    return { r: r.r, p: r.p, y: r.y, ku: r.ku };
  }
  if (q.i === "bitir") {
    const a = await kim.baskinAl(String(q.r || ""));
    if (!a) return { hata: "Bu baskın bulunamadı", yok: 1 };
    let y = Number(q.y), z = Number(q.z);
    if (!(y >= 0 && y <= 1) || ![0, 1, 2, 3].includes(z) || Date.now() - a.t < 3000) y = z = 0;
    // koca üs birkaç saniyede yıkılamaz
    if (y > (Date.now() - a.t) / 1e4) { y = Math.max(0, (Date.now() - a.t) / 1e4); if (z > 1) z = 1; }
    if (z === 3 && y < 0.999) z = 2;
    if (a.sv) { await klanlar(ortam).svSonuc(a.sv, a.r, z, y); return { tamam: 1, p: 0, y: 0, ku: 0 }; }
    const pay = Math.min(1, y * 0.8 + z * 0.0667), p = Math.round(a.p * pay), g = Math.round(a.y * pay), ku = z ? Math.round((a.ku * z) / 3) : -a.kay;
    const k = await L.sonuc(ben.id, a.id, z, ku, p, g);
    if (k) await hesap(ortam, k).gelEkle({ ad: ben.ad, y: Math.round(y * 100), z, p, g, ku: -ku, t: Date.now() });
    return { tamam: 1, p, y: g, ku };
  }
  return { hata: "İstek anlaşılamadı" };
}

// Sahibin onay sayfası. Karar yalnız düğmeyle (POST) verilir: posta programları linki kendiliğinden açabilir.
async function onaySayfa(istek, ortam, u) {
  const y = u.searchParams.get("y"), e = await belgeBak(ortam, "y", y);
  const yap = (ic, s = 200) => new Response('<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Son Karargâh</title><style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:14px;padding:20px;background:#14160f;color:#f1ecd9;font:18px/1.45 system-ui,sans-serif}h1{margin:0;font-size:26px}p{margin:0;overflow-wrap:anywhere}form{display:flex;gap:10px;flex-wrap:wrap}button{min-height:50px;padding:0 24px;font:inherit;color:#fff;border:0;border-radius:5px;background:#3f7a2c}button.h{background:#8a2a1b}</style>' + ic, {
    status: s, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "referrer-policy": "no-referrer", "x-frame-options": "DENY", "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'" },
  });
  if (!e) return yap("<h1>Link geçersiz</h1><p>Süresi dolmuş ya da eksik kopyalanmış olabilir.</p>", 400);
  const kim = await kisi(ortam, e);
  if (istek.method === "POST") {
    const k = new URLSearchParams((await istek.text()).slice(0, 200)).get("k");
    const yer = "e:" + (await ozet(e));
    if (k === "ban" && !sahip(ortam, e)) await yasakla(ortam, yer, e.replace(/^(.{2})[^@]*/, "$1***"));
    if (k === "evet" || k === "hayir") { if ((await kim.onay()) === "ban") await yasakAc(ortam, yer, k); else await kim.onayVer(k); }
    // onayı geri alınan oyuncu sıralamadan ve klanından da düşer
    if (k === "hayir") await dusur(ortam, kim);
  }
  const d = await kim.onay();
  const D = { evet: ["Onaylandı", "internetten oynayabilir."], hayir: ["Reddedildi", "internetten oynayamaz."], ban: ["Banlandı", "oyuna giremez. Kullandığı cihazlar da kapalı."] }[d] || ["Kayıt isteği", "internetten oynamak istiyor."];
  const dg = (k, ad, s) => '<button' + (s ? ' class="h"' : "") + ' name="k" value="' + k + '">' + ad + "</button>";
  return yap("<h1>" + D[0] + "</h1><p><b>" + kac(e) + "</b> " + D[1] + '</p><form method="post">' + (d === "ban" ? dg("evet", "Banı aç") : (d === "evet" ? "" : dg("evet", "Onayla")) + (d === "hayir" ? "" : dg("hayir", d === "evet" ? "Onayı geri al" : "Reddet", 1)) + dg("ban", "Banla", 1)) + "</form>");
}

export default {
  async fetch(istek, ortam) {
    const u = new URL(istek.url), k = u.searchParams.get("k") || "";
    if (u.pathname === "/onay") return onaySayfa(istek, ortam, u);
    if (["/giris", "/dogrula", "/durum"].includes(u.pathname)) {
      const bas = { "access-control-allow-origin": "*", "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" };
      if (istek.method !== "POST") return new Response("{}", { status: 405, headers: bas });
      return new Response(JSON.stringify(await giris(istek, ortam, u.pathname)), { headers: bas });
    }
    if (u.pathname === "/us" || u.pathname === "/us-oyuncu") {
      const bas = { "access-control-allow-origin": "*", "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" };
      if (istek.method !== "POST") return new Response("{}", { status: 405, headers: bas });
      return new Response(JSON.stringify(await (u.pathname === "/us" ? usKayit : oyuncular)(istek, ortam)), { headers: bas });
    }
    if (u.pathname !== "/oda") return new Response("Yok", { status: 404 });
    if (istek.headers.get("Upgrade") !== "websocket") return new Response("websocket gerek", { status: 426 });
    if (!/^\d{6}$/.test(k) || !/^(ev|mis)$/.test(u.searchParams.get("r")) || !/^[a-z0-9]{8,40}$/.test(u.searchParams.get("t") || "")) return new Response("gecersiz", { status: 400 });
    // oturum anahtarı adres satırında değil, alt protokol alanında gelir (kayıtlara düşmesin)
    const kim = await belgeBak(ortam, "o", (istek.headers.get("Sec-WebSocket-Protocol") || "").split(",")[1]?.trim() || "");
    const cz = (istek.headers.get("Sec-WebSocket-Protocol") || "").split(",")[2]?.trim();
    if (!kim || (await engel(ortam, kim, cz))) {
      const [dis, ic] = Object.values(new WebSocketPair());
      ic.accept(); ic.send("!oturum"); ic.close(1000);
      return new Response(null, { status: 101, webSocket: dis, headers: { "Sec-WebSocket-Protocol": "sk" } });
    }
    return ortam.ODA.get(ortam.ODA.idFromName(k)).fetch(istek);
  },
};

export class Hesap extends DurableObject {
  // imza anahtarı ilk gerektiğinde sunucunun kendisinde üretilir, dışarı verilmez
  async anahtar() {
    let a = await this.ctx.storage.get("anahtar");
    if (!a) await this.ctx.storage.put("anahtar", (a = b64(crypto.getRandomValues(new Uint8Array(32)))));
    return a;
  }
  async izin(n, sure) {
    let s = await this.ctx.storage.get("sayac");
    if (!s || s.t < Date.now()) s = { n: 0, t: Date.now() + sure };
    if (s.n >= n) return false;
    s.n++;
    await this.ctx.storage.put("sayac", s);
    await this.ctx.storage.setAlarm(s.t + 1000);
    return true;
  }
  async kodYap() {
    const k = String(1e5 + (crypto.getRandomValues(new Uint32Array(1))[0] % 9e5));
    await this.ctx.storage.put("kod", { h: await ozet(k), t: Date.now() + 6e5, d: 0 });
    return k;
  }
  async kodBak(k) {
    const q = await this.ctx.storage.get("kod");
    if (!q || q.t < Date.now() || q.d >= 5) return false;
    if (q.h === (await ozet(k))) { await this.ctx.storage.delete("kod"); return true; }
    q.d++;
    await this.ctx.storage.put("kod", q);
    return false;
  }
  // dakikada en çok 120 istek; sayaç bellekte durur
  hiz() { const t = Date.now(); if (!this.h || this.h.t < t) this.h = { n: 0, t: t + 6e4 }; return ++this.h.n <= 120; }
  async usSon() { return (await this.ctx.storage.get("us")) || null; }
  async degisim() { if (((await this.ctx.storage.get("degis")) || 0) > Date.now() - 7 * GUN) return false; await this.ctx.storage.put("degis", Date.now()); return true; }
  // hesabın kullandığı son 20 cihaz
  async cihazlar() { return (await this.ctx.storage.get("cih")) || []; }
  async cihazEk(h) { const L = await this.cihazlar(); if (!L.includes(h)) await this.ctx.storage.put("cih", [...L, h].slice(-20)); }
  /* --- "c:" ile başlayan nesne bir cihazdır: onu yasaklatan hesaplar --- */
  async banli() { return ((await this.ctx.storage.get("ban")) || []).length > 0; }
  async banEk(y) { const L = (await this.ctx.storage.get("ban")) || []; if (!L.includes(y)) await this.ctx.storage.put("ban", [...L, y]); }
  async banSil(y) { await this.ctx.storage.put("ban", ((await this.ctx.storage.get("ban")) || []).filter((x) => x !== y)); }
  /* --- yalnız "us-ban": sahibin gördüğü yasaklı listesi --- */
  async yasakYaz(yer, o) { o ? await this.ctx.storage.put("y:" + yer, { ...o, yer }) : await this.ctx.storage.delete("y:" + yer); }
  async yasaklar() { return [...(await this.ctx.storage.list({ prefix: "y:" })).values()].sort((a, b) => b.t - a.t); }
  async yeri(id) { const o = await this.ctx.storage.get("p:" + id); return o ? o.yer : ""; }
  // sahibin kararı: "evet", "hayir", "ban" ya da boş
  async onay() { return (await this.ctx.storage.get("onay")) || ""; }
  async onayVer(k) { await this.ctx.storage.put("onay", k); }
  async sorulsun() {
    if ((await this.ctx.storage.get("soruldu")) > Date.now() - GUN) return false;
    await this.ctx.storage.put("soruldu", Date.now());
    return true;
  }
  async usOku() {
    const u = await this.ctx.storage.get("us");
    const g = (await this.ctx.storage.get("gelen")) || [];
    return u ? { v: u.v, d: JSON.parse(u.d), g } : { v: 0, g };
  }
  async usYaz(v, d, gs = 0) {
    const u = (await this.ctx.storage.get("us")) || { v: 0 };
    if (u.v !== v) return { v: u.v, d: u.d ? JSON.parse(u.d) : undefined, cakisma: 1 };
    await this.ctx.storage.put("us", { v: v + 1, d, t: Date.now() });
    // oyuncunun işlediği baskın haberleri kutudan düşer
    gs = Math.min(gs, (await this.ctx.storage.get("gelNo")) || 0);
    const g = ((await this.ctx.storage.get("gelen")) || []), k = g.filter((x) => x.n > gs);
    if (k.length !== g.length) await this.ctx.storage.put("gelen", k);
    return { v: v + 1, tamam: 1, g: k };
  }
  async gelEkle(x) {
    const n = ((await this.ctx.storage.get("gelNo")) || 0) + 1, g = (await this.ctx.storage.get("gelen")) || [];
    await this.ctx.storage.put("gelNo", n);
    await this.ctx.storage.put("gelen", [...g, { n, ...x }].slice(-60));
  }
  async gelenler() { return (await this.ctx.storage.get("gelen")) || []; }
  async adSay() { return (await this.ctx.storage.get("adn")) || 0; }
  async adOnce() { return (await this.ctx.storage.get("adOnce")) || ((await this.oyuncu()) || {}).ad || ""; }
  async adYaz(ad, say) { const n = await this.adSay(); await this.ctx.storage.put({ adOnce: ad, adn: n + (say ? 1 : 0) }); }
  async oyuncu() { return (await this.ctx.storage.get("oyuncu")) || null; }
  async oyuncuYaz(o) { o ? await this.ctx.storage.put("oyuncu", o) : await this.ctx.storage.delete("oyuncu"); }
  async baskinYaz(a) { await this.ctx.storage.put("baskin", a); }
  // her baskının sonucu bir kez alınır
  async baskinAl(r) {
    const a = await this.ctx.storage.get("baskin");
    if (!a || a.r !== r || Date.now() - a.t > 2 * GUN) return null;
    await this.ctx.storage.delete("baskin");
    return a;
  }

  /* --- aşağısı yalnız "us-liste" adlı tek nesnede: "p:" oyuncunun künyesi, "b:" üssü --- */
  async koy(id, o) {
    const { b, s, f, dv, or, bl, og, ...k } = o, e = await this.ctx.storage.get("p:" + id);
    if (!e && !k.yer) return;
    await this.ctx.storage.put({ ["p:" + id]: { ...e, ...k, z: Date.now() }, ["b:" + id]: { b, s, f, dv, or, bl, og } });
  }
  async ussu(id) {
    const o = await this.ctx.storage.get("p:" + id);
    return o ? { id, ad: o.ad, hq: o.hq, ku: o.ku, ...(await this.ctx.storage.get("b:" + id)) } : null;
  }
  async sil(id) { await this.ctx.storage.delete(["p:" + id, "b:" + id]); }
  async adBos(ad, id) {
    const a = ad.toLocaleLowerCase("tr");
    for (const [k, o] of await this.ctx.storage.list({ prefix: "p:" })) if (k !== "p:" + id && o.ad.toLocaleLowerCase("tr") === a) return false;
    return true;
  }
  // yönetici aynı oyuncuya beklemeden yeniden saldırabilir; kalkan saldırılanın hakkıdır, onu geçemez
  neden(o, ben, yon) {
    const t = Date.now();
    if (o.kal > t) return { n: "kalkan", s: o.kal };
    const s = ((o.son || {})[ben] || 0) + ARA;
    return !yon && s > t ? { n: "ara", s } : null;
  }
  async hepsi(ben, yon) {
    const L = [];
    for (const [k, o] of await this.ctx.storage.list({ prefix: "p:" })) { const id = k.slice(2), e = id === ben ? null : this.neden(o, ben, yon); L.push({ id, ad: o.ad, hq: o.hq, ku: o.ku, z: o.z, e }); }
    return L.sort((a, b) => b.ku - a.ku || b.hq - a.hq).slice(0, 100);
  }
  // saldıran yalnız binaları, surları ve devriyeyi görür; elde kaç birlik olduğunu görmez
  async baskinU(id) { const { or, og, ...o } = (await this.ctx.storage.get("b:" + id)) || {}; return o; }
  async saldir(ben, id, basla, yon) {
    const o = id !== ben && (await this.ctx.storage.get("p:" + id)), a = await this.ctx.storage.get("p:" + ben);
    if (!o || !a) return { hata: "Bu oyuncu artık listede değil" };
    const e = this.neden(o, ben, yon);
    if (e) return { hata: e.n === "kalkan" ? "Bu üs az önce saldırıya uğradı, kalkanı var" : "Bu oyuncuya kısa süre önce saldırdın" };
    // kendinden çok zayıfa saldıran az kazanır
    const fark = a.hq - o.hq, c = (fark >= 20 ? 0.15 : fark >= 10 ? 0.4 : 1), r = {
      p: Math.floor(o.p * PAY * c), y: Math.floor(o.y * PAY * c),
      ku: Math.max(3, Math.round((20 + Math.max(-12, Math.min(16, (o.ku - a.ku) / 20))) * c)), kay: Math.min(a.ku, 12),
    };
    if (!basla) return { ad: o.ad, hq: o.hq, ...r, ...(await this.baskinU(id)) };
    const t = Date.now(), son = Object.fromEntries(Object.entries(o.son || {}).filter(([, z]) => z + ARA > t));
    await this.ctx.storage.put("p:" + id, { ...o, son: { ...son, [ben]: t } });
    return { ...r, r: b64(crypto.getRandomValues(new Uint8Array(12))) };
  }
  async sonuc(ben, id, z, ku, p, y) {
    const o = await this.ctx.storage.get("p:" + id), a = await this.ctx.storage.get("p:" + ben);
    if (a) await this.ctx.storage.put("p:" + ben, { ...a, ku: Math.max(0, a.ku + ku) });
    if (!o) return null;
    await this.ctx.storage.put("p:" + id, { ...o, ku: Math.max(0, o.ku - ku), p: Math.max(0, o.p - p), y: Math.max(0, o.y - y), ...(z ? { kal: Date.now() + KALKAN } : {}) });
    return o.yer;
  }
  async kupalar() {
    const P = {};
    for (const [k, o] of await this.ctx.storage.list({ prefix: "p:" })) P[k.slice(2)] = { ku: o.ku, hq: o.hq };
    return P;
  }

  /* --- aşağısı yalnız "us-klan" adlı tek nesnede: "k:" klan {id, ad, bas: lider, u: üyeler, is: asker istekleri, at: çıkarılanlar} --- */
  async hepsiK() { return [...(await this.ctx.storage.list({ prefix: "k:" })).values()]; }
  async uyeMi(kl, id) { const k = await this.ctx.storage.get("k:" + kl); return !!k && k.u.some((u) => u.id === id); }
  async kur(id, ad, u) {
    const a = ad.toLocaleLowerCase("tr"), H = await this.hepsiK();
    if (H.some((k) => k.ad.toLocaleLowerCase("tr") === a)) return { hata: "Bu klan adı alınmış, başka bir ad yaz" };
    await this.ctx.storage.put("k:" + id, { id, ad, bas: u.id, u: [u], is: [], at: [] });
    return { id };
  }
  async adDeg(kl, ben, ad, yon) {
    const H = await this.hepsiK(), k = H.find((x) => x.id === kl), a = ad.toLocaleLowerCase("tr");
    if (!k || k.bas !== ben) return { hata: "Klan adını yalnız lider değiştirebilir" };
    if (k.ad === ad) return {};
    if (!yon && (k.adn || 0) >= HAK) return { hata: "Klanın ad değiştirme hakkı bitti" };
    if (H.some((x) => x !== k && x.ad.toLocaleLowerCase("tr") === a)) return { hata: "Bu klan adı alınmış, başka bir ad yaz" };
    await this.ctx.storage.put("k:" + kl, { ...k, ad, adn: (k.adn || 0) + (yon ? 0 : 1) });
    return {};
  }
  async uyeAd(kl, id, ad) {
    const k = await this.ctx.storage.get("k:" + kl);
    if (k) await this.ctx.storage.put("k:" + kl, { ...k, u: k.u.map((u) => (u.id === id ? { ...u, ad } : u)) });
  }
  async gir(id, u) {
    const k = await this.ctx.storage.get("k:" + id);
    if (!k) return { hata: "Bu klan artık yok" };
    if (k.at.includes(u.id)) return { hata: "Bu klandan çıkarılmışsın, yeniden giremezsin" };
    if (k.u.length >= UYE) return { hata: "Klan dolu" };
    if (!k.u.some((x) => x.id === u.id)) await this.ctx.storage.put("k:" + id, { ...k, u: [...k.u, u] });
    return { id };
  }
  // lider ayrılırsa klan en eski üyeye geçer, son üye ayrılınca klan kapanır
  async cik(kl, id) {
    const k = await this.ctx.storage.get("k:" + kl);
    if (!k) return;
    const u = k.u.filter((x) => x.id !== id);
    if (!u.length) { await this.ctx.storage.delete("k:" + kl); return; }
    await this.ctx.storage.put("k:" + kl, { ...k, u, is: k.is.filter((x) => x.id !== id), bas: k.bas === id ? u[0].id : k.bas });
  }
  async at(kl, ben, id) {
    const k = await this.ctx.storage.get("k:" + kl);
    if (!k || k.bas !== ben || id === ben || !k.u.some((u) => u.id === id)) return { hata: "Bunu yalnız klanın lideri yapabilir" };
    await this.ctx.storage.put("k:" + kl, { ...k, u: k.u.filter((x) => x.id !== id), is: k.is.filter((x) => x.id !== id), at: [...k.at, id].slice(-50) });
    return {};
  }
  async iste(kl, id, kap, yon) {
    const k = await this.ctx.storage.get("k:" + kl), t = Date.now();
    if (!k || !k.u.some((u) => u.id === id)) return { hata: "Bu klanda değilsin" };
    if (!yon && k.is.some((x) => x.id === id && x.t + ISTE > t)) return { hata: "Az önce asker istedin, biraz bekle" };
    await this.ctx.storage.put("k:" + kl, { ...k, is: [...k.is.filter((x) => x.id !== id && x.t + ISTE > t), { id, kap, dol: 0, t }] });
    return {};
  }
  async ver(kl, ben, id, w) {
    const k = await this.ctx.storage.get("k:" + kl), x = k && k.is.find((x) => x.id === id && x.t + ISTE > Date.now()), a = k && k.u.find((u) => u.id === id);
    if (!x || !a || id === ben || !k.u.some((u) => u.id === ben)) return { hata: "Bu istek kapanmış" };
    if (x.dol + w > x.kap) return { hata: "Bu birlik isteğe sığmıyor" };
    await this.ctx.storage.put("k:" + kl, { ...k, is: k.is.map((y) => (y === x ? { ...y, dol: y.dol + w } : y)), u: k.u.map((u) => (u.id === ben ? { ...u, b: u.b + 1 } : u)) });
    return { yer: a.yer };
  }
  /* --- klan savaşı: "s:" savaş {id, t, s bitiş, bot, k: [iki klan {id, ad, u}], v: saldırılar {no, yan, a saldıran, h hedef, z, y, t}} --- */
  async savas(id) { return (await this.ctx.storage.get("s:" + id)) || null; }
  async meydan(kl, ben, h) {
    const k = await this.ctx.storage.get("k:" + kl), o = h !== kl && (await this.ctx.storage.get("k:" + h)), t = Date.now();
    if (!k || k.bas !== ben) return { hata: "Savaşı yalnız klanın lideri açabilir" };
    if (!o) return { hata: "Bu klan artık yok" };
    if (k.sv) return { hata: "Klanın zaten savaşta" };
    if (o.sv) return { hata: "Bu klan şu an başka bir savaşta" };
    await this.ctx.storage.put("k:" + h, { ...o, tk: [...(o.tk || []).filter((m) => m.id !== kl && m.t + SVS > t), { id: kl, t }].slice(-20) });
    return {};
  }
  async meyRed(kl, ben, h) {
    const k = await this.ctx.storage.get("k:" + kl);
    if (!k || k.bas !== ben) return { hata: "Buna yalnız klanın lideri karar verir" };
    await this.ctx.storage.put("k:" + kl, { ...k, tk: (k.tk || []).filter((m) => m.id !== h) });
    return {};
  }
  // h yoksa rakip bilgisayar klanıdır
  async svKur(kl, ben, h, P) {
    const k = await this.ctx.storage.get("k:" + kl), t = Date.now(), sr = Number(this.env.SVS) || SVS, R = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
    if (!k || k.bas !== ben) return { hata: "Savaşı yalnız klanın lideri açabilir" };
    if (k.sv) return { hata: "Klanın zaten savaşta" };
    const sira = (x) => x.u.filter((u) => P[u.id]).map(({ id, ad, yer }) => ({ id, ad, yer, hq: P[id].hq })).sort((a, b) => b.hq - a.hq);
    let A = sira(k), B, ad, v = [];
    if (!A.length) return { hata: "Savaşacak üye yok" };
    if (h) {
      const o = await this.ctx.storage.get("k:" + h);
      if (!(k.tk || []).some((m) => m.id === h && m.t + SVS > t) || !o) return { hata: "Bu meydan okuma kapanmış" };
      if (o.sv) return { hata: "Bu klan şu an başka bir savaşta" };
      B = sira(o); ad = o.ad;
      const n = Math.min(A.length, B.length);
      if (!n) return { hata: "Karşı klanda savaşacak üye yok" };
      A = A.slice(0, n); B = B.slice(0, n);
    } else {
      const sec = (L) => L[Math.floor(R() * L.length)], N = ["Kaya", "Poyraz", "Sancak", "Tipi", "Akrep", "Yıldırım", "Duman", "Pusat", "Çakal", "Kalkan", "Burç", "Tufan", "Pala", "Doruk", "Keskin", "Batur", "Gölge", "Şimşek", "Atmaca", "Tunç", "Sarp", "Hisar", "Barut", "Kılıç", "Boran", "Çelik", "Kartal", "Alp", "Ejder", "Börü"];
      for (let i = N.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [N[i], N[j]] = [N[j], N[i]]; }
      ad = sec(["Demir", "Kara", "Gri", "Kızıl", "Sessiz", "Çelik"]) + " " + sec(["Bölük", "Tabur", "Alay", "Tugay"]);
      B = A.map((u, i) => ({ id: "bot" + i, ad: N[i], hq: Math.max(1, Math.min(99, u.hq + Math.floor(R() * 5) - 2)), bot: 1 + Math.floor(R() * 1e9) }));
      // bilgisayarın saldırıları baştan çekilir, saati gelince görünür
      for (const b of B) for (let i = 0; i < SVH; i++) { const q = R(), z = q < 0.2 ? 0 : q < 0.58 ? 1 : q < 0.88 ? 2 : 3; v.push({ yan: 1, a: b.id, h: sec(A).id, z, y: +(z === 3 ? 1 : z === 2 ? 0.6 + R() * 0.35 : z ? 0.5 + R() * 0.2 : R() * 0.45).toFixed(3), t: t + Math.floor((0.04 + 0.92 * R()) * sr) }); }
    }
    const id = b64(crypto.getRandomValues(new Uint8Array(9)));
    await this.ctx.storage.put("s:" + id, { id, t, s: t + sr, bot: h ? 0 : 1, k: [{ id: kl, ad: k.ad, u: A }, { id: h || "bot", ad, u: B }], v });
    await this.ctx.storage.put("k:" + kl, { ...k, sv: id, tk: [] });
    if (h) await this.ctx.storage.put("k:" + h, { ...(await this.ctx.storage.get("k:" + h)), sv: id, tk: [] });
    return {};
  }
  async svHedef(kl, ben, h, sal) {
    const k = await this.ctx.storage.get("k:" + kl), w = k && k.sv && (await this.savas(k.sv));
    if (!w || w.s <= Date.now()) return { hata: "Klanın şu an savaşta değil" };
    const n = w.k[0].id === kl ? 0 : 1, u = w.k[1 - n].u.find((x) => x.id === h), kal = w.k[n].u.some((x) => x.id === ben) ? SVH - w.v.filter((v) => v.a === ben).length : 0;
    if (!u) return { hata: "Bu oyuncu karşı klanın savaşçısı değil" };
    if (sal && !w.k[n].u.some((x) => x.id === ben)) return { hata: "Bu savaşın kadrosunda değilsin, sonraki savaşa katılabilirsin" };
    if (sal && kal < 1) return { hata: "Bu savaştaki saldırı hakkın bitti" };
    return { w: w.id, yan: n, kal, ad: u.ad, hq: u.hq, bot: u.bot };
  }
  // hak, saldırı başlarken harcanır: sonucu beğenmeyen oyunu kapatıp yeniden deneyemez
  async svBasla(kl, ben, h, no) {
    const q = await this.svHedef(kl, ben, h, 1);
    if (q.hata) return q;
    const w = await this.savas(q.w);
    w.v.push({ no, yan: q.yan, a: ben, h, z: 0, y: 0, t: Date.now() });
    await this.ctx.storage.put("s:" + w.id, w);
    return {};
  }
  async svSonuc(id, no, z, y) {
    const w = await this.savas(id), v = w && w.v.find((x) => x.no === no);
    if (!v) return;
    v.z = z; v.y = +y.toFixed(4);
    await this.ctx.storage.put("s:" + id, w);
  }
  // süresi dolan savaşlar kapanır; saldırı yapanların ödülü gelen kutularına yazılmak üzere döner
  async svBit() {
    const O = [], t = Date.now();
    for (const [anah, w] of await this.ctx.storage.list({ prefix: "s:" })) {
      if (w.s > t) continue;
      const T = [0, 1].map((i) => topla(puan(w, i))), f = T[0].z - T[1].z || Math.round((T[0].y - T[1].y) * 1000);
      for (const i of [0, 1]) {
        const so = f === 0 ? 0 : (f > 0) === (i === 0) ? 1 : -1, o = w.k[1 - i], k = await this.ctx.storage.get("k:" + w.k[i].id);
        if (k && k.sv === w.id) { const { sv, ...q } = k; await this.ctx.storage.put("k:" + k.id, { ...q, gz: (k.gz || 0) + (so > 0 && !w.bot ? 1 : 0), son: { ad: o.ad, so, biz: T[i].z, on: T[1 - i].z, t: w.s } }); }
        for (const u of w.k[i].u) {
          if (!u.yer || !w.v.some((v) => v.a === u.id)) continue;
          const p = odul(u.hq, so, w.bot);
          O.push({ yer: u.yer, g: { sv: 1, so, ad: o.ad, biz: T[i].z, on: T[1 - i].z, op: p, oy: Math.round(p * 0.7), p: 0, g: 0, ku: 0, y: 0, z: 0, t: w.s } });
        }
      }
      await this.ctx.storage.delete(anah);
    }
    return O;
  }
  async sorulmadi() { await this.ctx.storage.delete("soruldu"); }
  async alarm() { await this.ctx.storage.delete(["kod", "sayac"]); }
}

export class Oda extends DurableObject {
  bul(rol) { return this.ctx.getWebSockets(rol).find((w) => w.readyState === 1 && !w.deserializeAttachment()?.bitti); }
  kapat(w, s) { try { w.serializeAttachment({ ...w.deserializeAttachment(), bitti: 1 }); if (s) w.send(s); w.close(1000); } catch {} }

  async fetch(istek) {
    const q = new URL(istek.url).searchParams, rol = q.get("r"), t = q.get("t");
    const [dis, ic] = Object.values(new WebSocketPair());
    const eski = this.bul(rol);
    let ret = "";
    // aynı cihaz (aynı anahtar) kopunca yerine geri gelebilir; başkası dolu yere giremez
    if (eski && eski.deserializeAttachment().t !== t) ret = "!dolu";
    else if (rol === "mis" && !this.bul("ev")) ret = "!yok";
    if (ret) { ic.accept(); ic.send(ret); ic.close(1000); return new Response(null, { status: 101, webSocket: dis, headers: { "Sec-WebSocket-Protocol": "sk" } }); }
    if (eski) this.kapat(eski);
    this.ctx.acceptWebSocket(ic, [rol]);
    ic.serializeAttachment({ rol, t });
    const ev = this.bul("ev"), mis = this.bul("mis");
    if (rol === "ev") ic.send("!hazir");
    if (ev && mis) { ev.send("!bagli"); mis.send("!bagli"); }
    return new Response(null, { status: 101, webSocket: dis, headers: { "Sec-WebSocket-Protocol": "sk" } });
  }

  webSocketMessage(w, m) {
    const a = w.deserializeAttachment();
    if (typeof m !== "string" || m.length > EN || a.bitti) return this.kapat(w);
    const o = this.bul(a.rol === "ev" ? "mis" : "ev");
    if (m === "!kes") { if (a.rol === "ev" && o) this.kapat(o, "!atildi"); return; }
    if (m[0] === "!") return;
    if (o) o.send(m);
  }

  webSocketClose(w) { this.ayrildi(w); }
  webSocketError(w) { this.ayrildi(w); }
  ayrildi(w) {
    const a = w.deserializeAttachment();
    if (!a || a.bitti) return;
    this.kapat(w);
    const o = this.bul(a.rol === "ev" ? "mis" : "ev");
    if (o) o.send("!koptu");
  }
}
