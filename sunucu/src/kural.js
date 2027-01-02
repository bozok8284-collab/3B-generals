// Üssüm kaydının denetimi. Oyun oyuncunun cihazında çalıştığı için gelen kayda güvenilmez: seviye, adet ve süreler burada yeniden hesaplanır.
// Sayılar us.js ile aynıdır, orada değişirse burada da değişmeli.
const SUR_ = [[2, 10], [10, 1200], [11, 1800], [30, 43200], [31, 43200], [60, 345600], [61, 345600], [98, 1062000], [99, 2592000]];
const sureH = (L) => {
  if (L <= 2) return 10;
  for (let i = 1; i < SUR_.length; i++) { const [a, x] = SUR_[i - 1], [b, y] = SUR_[i]; if (L <= b) return x * Math.pow(y / x, (L - a) / (b - a)); }
  return 2592000;
};
const SC = { hq: 1, tic: .21, ikm: .21, san: .21, kis: .28, fab: .24, hav: .24, tar: .21, mak: .19, top: .24, fuz: .23, tes: .24, laz: .24, rmp: .26, alk: .21, hvk: .21, ryt: .26 };
const AC = { hq: [1], tic: [1, 6, 18, 35, 55], ikm: [1, 6, 18, 35, 55], san: [3, 15, 40, 70], kis: [1], fab: [5], hav: [20], tar: [1, 4, 12, 25, 45, 65], mak: [2, 7, 16, 32, 52], top: [8, 22, 44, 68], fuz: [10, 20, 36, 58, 80], tes: [15, 34, 60, 85], laz: [25, 42, 64, 88], rmp: [50, 75], alk: [4, 20, 40, 62], hvk: [12, 28, 48, 72], ryt: [30, 56, 82] };
export const AGIR = { er: 1, rok: 1, cip: 3, mkn: 2, oz: 4, tan: 5, hvn: 2, hel: 6, obu: 6, agr: 8 };
export const sure = (k, L) => (L < 2 ? (k === "hq" ? 10 : 12) : sureH(L) * SC[k]), say = (k, L) => (k === "sur" ? Math.min(230, 40 + L * 2) : AC[k].filter((q) => L >= q).length);
const kepS = (L) => 2 + (L >= 15) + (L >= 35) + (L >= 60), yuv = (n) => { const b = Math.pow(10, Math.max(0, Math.floor(Math.log10(n)) - 2)); return Math.round(n / b) * b; };
const malHq = (L) => yuv(1.6 * (250 * Math.pow(L, 1.6) + (.5 * 900 * Math.pow(L, 1.45) * (L < 2 ? 0 : sureH(L))) / 3600));
// klan savaşının ödülü: karargâh seviyesine göre; bilgisayar klanına karşı yarısı
export const odul = (L, so, bot) => yuv(malHq(Math.min(99, L + 1)) * (so > 0 ? 0.4 : so ? 0.06 : 0.2) * (bot ? 0.5 : 1));
const hqL = (d) => d.b.find((b) => b.k === "hq").l;
export const kap = (d) => yuv(Math.max(25000, 3 * malHq(Math.min(99, hqL(d) + 1))) * (1 + d.b.reduce((n, b) => n + (b.k === "san" ? b.l * .004 : 0), 0)));

// kuralla kurulamayacak üs: nedeni döner
export function bicim(d) {
  const H = hqL(d), n = {}, tam = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
  for (const b of d.b) {
    if (!Object.hasOwn(AC, b.k)) return "bina türü";
    n[b.k] = (n[b.k] || 0) + 1;
    if (b.l > H) return "bina seviyesi";
  }
  for (const k in n) if (n[k] > say(k, H)) return "bina sayısı";
  if (d.sd !== undefined && !Array.isArray(d.sd)) return "sur";
  const sd = d.sd || [];
  if (d.s.length + sd.length > say("sur", H) + 10 || d.s.some((s) => s.l > H) || !sd.every((l) => tam(l, 1, H))) return "sur";
  for (const k in d.bl) if (!Object.hasOwn(AGIR, k) || !tam(d.bl[k], 1, H)) return "birlik seviyesi";
  let w = 0;
  for (const k in d.or) { if (!Object.hasOwn(AGIR, k) || !tam(d.or[k], 0, 5000)) return "ordu"; w += d.or[k] * AGIR[k]; }
  // klandan gelen birlikler ordu yerini aşabilir, pay geniş tutulur
  const en = (k) => Math.max(0, ...d.b.filter((b) => b.k === k).map((b) => b.l));
  if (w > (20 + en("kis") * .9 + en("fab") * .5 + en("hav") * .5) * 4 + 150) return "ordu";
  return d.kuy.every((k) => Object.hasOwn(AGIR, k)) ? "" : "ordu";
}
// eski kayıttan yenisine bu sürede (sn) varılabilir mi? eski yoksa sıfırdan. Eskide süren iş bitmiş sayılabilir
export function vakit(d, eski, sn) {
  const E = new Map(eski ? eski.b.map((b) => [b.i, b]) : []), K = kepS(hqL(d)), ver = (n) => sn * 1.1 * n + 1200 * n;
  let is = 0, hq = 0;
  for (const b of d.b) {
    let e = E.get(b.i); if (e && e.k !== b.k) e = null;
    let t = 0;
    // ilk kurulan binalar 1. seviyede gelir
    for (let l = (e ? e.l + (e.up ? 1 : 0) : 1) + 1; l <= b.l; l++) t += sure(b.k, l);
    is += t; if (b.k === "hq") hq = t;
  }
  let ar = 0;
  for (const k in d.bl) for (let l = ((eski && eski.bl[k]) || 1) + (eski && eski.ar && eski.ar.k === k ? 1 : 0) + 1; l <= d.bl[k]; l++) ar += sure("kis", l);
  return hq <= ver(1) && ar <= ver(1) && is <= ver(K);
}
// para, petrol ve kupa olabilecek en çoğa indirilir
export function kirp(d, eski, sn) {
  const c = kap(d) * 1.02, o = eski || { p: 0, y: 0, ku: 0 };
  d.p = Math.min(d.p, Math.max(c, o.p)); d.y = Math.min(d.y, Math.max(c, o.y));
  d.ku = Math.min(d.ku, o.ku + 50 * (Math.floor(sn / 60) + 3));
  return d;
}
