// Son Karargâh oda sunucusu: farklı ağdaki iki oyuncuyu 6 haneli kodla buluşturur, iletileri birinden öbürüne taşır.
// Oda açmak ve katılmak için e-postayla oturum gerekir: adrese 6 haneli giriş kodu gider, doğruysa oyunun
// sahibine (GONDEREN) onay postası düşer. Sahibi onaylayınca imzalı anahtar verilir; onay aynı linkten geri alınabilir.
// E-posta adresi saklanmaz, onay kaydı ve Üssüm modunun üssü adresin özetiyle durur. Savaş kaydedilmez. Cloudflare Workers + Durable Objects (ücretsiz plan yeter).
import { DurableObject } from "cloudflare:workers";

const EN = 4 << 20; // bir iletinin en büyük boyu

const GUN = 864e5, OTURUM = 180 * GUN;
const yaz = new TextEncoder();
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const coz = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const ozet = async (s) => b64(await crypto.subtle.digest("SHA-256", yaz.encode(s)));
const hesap = (ortam, ad) => ortam.HESAP.get(ortam.HESAP.idFromName(ad));
const imza = async (ortam, ne) => crypto.subtle.importKey("raw", coz(await hesap(ortam, "genel").anahtar()), { name: "HMAC", hash: "SHA-256" }, false, [ne]);

// imzalı belge: n = ne için (o: oturum, b: onay bekleyen, y: sahibin onay linki); biri öbürünün yerine geçmez
async function belge(ortam, n, e, sure) {
  const g = b64(yaz.encode(JSON.stringify({ n, e, s: Date.now() + sure })));
  return g + "." + b64(await crypto.subtle.sign("HMAC", await imza(ortam, "sign"), yaz.encode(g)));
}
async function belgeBak(ortam, n, t) {
  try {
    const [g, i] = String(t).split(".");
    if (!(await crypto.subtle.verify("HMAC", await imza(ortam, "verify"), coz(i), yaz.encode(g)))) return null;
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
    if (await onayli(ortam, e)) return { t: await belge(ortam, "o", e, OTURUM) };
    return (await (await kisi(ortam, e)).onay()) === "hayir" ? { son: "Kayıt isteğin kabul edilmedi" } : { bekle: 1 };
  }
  const e = String(q.e || "").trim().toLowerCase();
  if (e.length > 120 || !/^[^\s@<>",;:]+@[^\s@<>",;:]+\.[a-z]{2,}$/.test(e)) return { hata: "E-posta adresi doğru görünmüyor" };
  if (!temiz(ortam.BREVO_KEY) || !temiz(ortam.GONDEREN)) return { hata: "Sunucuda posta ayarı eksik" };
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
const US_EN = 9e4;
function usDogru(d) {
  const o = (x) => x && typeof x === "object" && !Array.isArray(x), s = (x, a, b) => Number.isInteger(x) && x >= a && x <= b, yer = (q) => o(q) && s(q.x, 0, 47) && s(q.y, 0, 47);
  return o(d) && d.v === 1 && Array.isArray(d.b) && d.b.length < 80 && d.b.every((b) => yer(b) && /^[a-z]{2,3}$/.test(b.k) && s(b.l, 0, 99)) && d.b.some((b) => b.k === "hq") && Array.isArray(d.s) && d.s.length <= 300 && d.s.every((q) => yer(q) && s(q.l, 1, 99)) && o(d.or) && o(d.bl) && Array.isArray(d.kuy) && d.kuy.length < 500 && ["p", "y", "ku", "z"].every((k) => Number.isFinite(d[k]) && d[k] >= 0);
}
async function usKayit(istek, ortam) {
  let q;
  try { const m = await istek.text(); if (m.length > US_EN) throw 0; q = JSON.parse(m); } catch { return { hata: "Kayıt anlaşılamadı" }; }
  const e = await belgeBak(ortam, "o", q && q.t);
  if (!e || !(await onayli(ortam, e))) return { oturum: 1, hata: "Oturumun kapanmış" };
  const kim = await kisi(ortam, e);
  if (q.d === undefined) return kim.usOku();
  if (!usDogru(q.d) || !Number.isInteger(q.v)) return { hata: "Kayıt bozuk" };
  return kim.usYaz(q.v, JSON.stringify(q.d));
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
    if (k === "evet" || k === "hayir") await kim.onayVer(k);
  }
  const d = await kim.onay();
  return yap("<h1>" + (d === "evet" ? "Onaylandı" : d === "hayir" ? "Reddedildi" : "Kayıt isteği") + "</h1><p><b>" + kac(e) + "</b> " + (d === "evet" ? "internetten oynayabilir." : d === "hayir" ? "internetten oynayamaz." : "internetten oynamak istiyor.") + '</p><form method="post">' + (d === "evet" ? "" : '<button name="k" value="evet">Onayla</button>') + (d === "hayir" ? "" : '<button class="h" name="k" value="hayir">' + (d === "evet" ? "Onayı geri al" : "Reddet") + "</button>") + "</form>");
}

export default {
  async fetch(istek, ortam) {
    const u = new URL(istek.url), k = u.searchParams.get("k") || "";
    if (u.pathname === "/onay") return onaySayfa(istek, ortam, u);
    if (["/giris", "/dogrula", "/durum"].includes(u.pathname)) {
      const bas = { "access-control-allow-origin": "*", "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
      if (istek.method !== "POST") return new Response("{}", { status: 405, headers: bas });
      return new Response(JSON.stringify(await giris(istek, ortam, u.pathname)), { headers: bas });
    }
    if (u.pathname === "/us") {
      const bas = { "access-control-allow-origin": "*", "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
      if (istek.method !== "POST") return new Response("{}", { status: 405, headers: bas });
      return new Response(JSON.stringify(await usKayit(istek, ortam)), { headers: bas });
    }
    if (u.pathname !== "/oda") return new Response("Son Karargah oda sunucusu calisiyor");
    if (istek.headers.get("Upgrade") !== "websocket") return new Response("websocket gerek", { status: 426 });
    if (!/^\d{6}$/.test(k) || !/^(ev|mis)$/.test(u.searchParams.get("r")) || !/^[a-z0-9]{8,40}$/.test(u.searchParams.get("t") || "")) return new Response("gecersiz", { status: 400 });
    // oturum anahtarı adres satırında değil, alt protokol alanında gelir (kayıtlara düşmesin)
    const kim = await belgeBak(ortam, "o", (istek.headers.get("Sec-WebSocket-Protocol") || "").split(",")[1]?.trim() || "");
    if (!kim || !(await onayli(ortam, kim))) {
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
  // sahibin kararı: "evet", "hayir" ya da boş
  async onay() { return (await this.ctx.storage.get("onay")) || ""; }
  async onayVer(k) { await this.ctx.storage.put("onay", k); }
  async sorulsun() {
    if ((await this.ctx.storage.get("soruldu")) > Date.now() - GUN) return false;
    await this.ctx.storage.put("soruldu", Date.now());
    return true;
  }
  async usOku() {
    const u = await this.ctx.storage.get("us");
    return u ? { v: u.v, d: JSON.parse(u.d) } : { v: 0 };
  }
  async usYaz(v, d) {
    const u = (await this.ctx.storage.get("us")) || { v: 0 };
    if (u.v !== v) return { v: u.v, d: u.d ? JSON.parse(u.d) : undefined, cakisma: 1 };
    await this.ctx.storage.put("us", { v: v + 1, d, t: Date.now() });
    return { v: v + 1, tamam: 1 };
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
