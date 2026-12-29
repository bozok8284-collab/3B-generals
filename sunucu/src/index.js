// Son Karargâh oda sunucusu: farklı ağdaki iki oyuncuyu 6 haneli kodla buluşturur, iletileri birinden öbürüne taşır.
// Oda açmak ve katılmak için e-postayla oturum gerekir: adrese 6 haneli giriş kodu gider, doğruysa imzalı anahtar verilir.
// E-posta adresi saklanmaz; özeti en çok bir gün durur. Savaş kaydedilmez. Cloudflare Workers + Durable Objects (ücretsiz plan yeter).
import { DurableObject } from "cloudflare:workers";

const EN = 4 << 20; // bir iletinin en büyük boyu

const GUN = 864e5, OTURUM = 180 * GUN;
const yaz = new TextEncoder();
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const coz = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const ozet = async (s) => b64(await crypto.subtle.digest("SHA-256", yaz.encode(s)));
const hesap = (ortam, ad) => ortam.HESAP.get(ortam.HESAP.idFromName(ad));
const imza = async (ortam, ne) => crypto.subtle.importKey("raw", coz(await hesap(ortam, "genel").anahtar()), { name: "HMAC", hash: "SHA-256" }, false, [ne]);

async function oturumVer(ortam, e) {
  const g = b64(yaz.encode(JSON.stringify({ e, s: Date.now() + OTURUM })));
  return g + "." + b64(await crypto.subtle.sign("HMAC", await imza(ortam, "sign"), yaz.encode(g)));
}
async function oturumBak(ortam, t) {
  try {
    const [g, i] = t.split(".");
    if (!(await crypto.subtle.verify("HMAC", await imza(ortam, "verify"), coz(i), yaz.encode(g)))) return null;
    const o = JSON.parse(new TextDecoder().decode(coz(g)));
    return o.s > Date.now() ? o.e : null;
  } catch { return null; }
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
  try { const m = await istek.text(); if (m.length > 1000) throw 0; q = JSON.parse(m); } catch { return { hata: "İstek anlaşılamadı" }; }
  const e = String(q.e || "").trim().toLowerCase();
  if (e.length > 120 || !/^[^\s@<>",;:]+@[^\s@<>",;:]+\.[a-z]{2,}$/.test(e)) return { hata: "E-posta adresi doğru görünmüyor" };
  const kim = hesap(ortam, "e:" + (await ozet(e)));
  if (yol === "/dogrula") return (await kim.kodBak(String(q.k || ""))) ? { t: await oturumVer(ortam, e) } : { hata: "Kod yanlış ya da süresi dolmuş" };
  // yapıştırırken araya giren boşluk ve tırnak sorun olmasın
  const temiz = (x) => String(x || "").replace(/[\s"']/g, ""), anahtar = temiz(ortam.BREVO_KEY), gonderen = temiz(ortam.GONDEREN);
  if (!anahtar || !gonderen) return { hata: "Sunucuda posta ayarı eksik" };
  // posta yağdırılmasın: adres başına, bağlantı başına ve toplam sınır
  const ip = hesap(ortam, "i:" + (await ozet(istek.headers.get("CF-Connecting-IP") || "")));
  if (!(await ip.izin(10, 36e5)) || !(await kim.izin(5, 36e5))) return { hata: "Çok fazla kod istendi, bir saat sonra dene" };
  if (!(await hesap(ortam, "genel").izin(280, GUN))) return { hata: "Bugünlük posta hakkı doldu, yarın dene" };
  const kod = await kim.kodYap();
  const r = await fetch(ortam.POSTA_URL || "https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": anahtar, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: { name: "Son Karargâh", email: gonderen }, to: [{ email: e }],
      subject: "Son Karargâh giriş kodun: " + kod,
      textContent: "Giriş kodun: " + kod + "\n\nKod 10 dakika geçerli. Bunu sen istemediysen bu postayı yok say.",
    }),
  }).catch(() => null);
  if (!r || !r.ok) return { hata: await neden(r, anahtar) };
  return { tamam: 1 };
}

export default {
  async fetch(istek, ortam) {
    const u = new URL(istek.url), k = u.searchParams.get("k") || "";
    if (u.pathname === "/giris" || u.pathname === "/dogrula") {
      const bas = { "access-control-allow-origin": "*", "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
      if (istek.method !== "POST") return new Response("{}", { status: 405, headers: bas });
      return new Response(JSON.stringify(await giris(istek, ortam, u.pathname)), { headers: bas });
    }
    if (u.pathname !== "/oda") return new Response("Son Karargah oda sunucusu calisiyor");
    if (istek.headers.get("Upgrade") !== "websocket") return new Response("websocket gerek", { status: 426 });
    if (!/^\d{6}$/.test(k) || !/^(ev|mis)$/.test(u.searchParams.get("r")) || !/^[a-z0-9]{8,40}$/.test(u.searchParams.get("t") || "")) return new Response("gecersiz", { status: 400 });
    // oturum anahtarı adres satırında değil, alt protokol alanında gelir (kayıtlara düşmesin)
    const kim = await oturumBak(ortam, (istek.headers.get("Sec-WebSocket-Protocol") || "").split(",")[1]?.trim() || "");
    if (!kim) {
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
