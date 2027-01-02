package com.kizilova.oyun;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Base64;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.security.PublicKey;
import java.security.Signature;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Oyun kendini günceller: liste indirilir, imzası içerideki açık anahtarla doğrulanır,
 * değişen dosyalar tek tek özetiyle denetlenip ayrı klasöre konur. Uygulama silinip kurulmaz.
 * Yeni sürüm üç açılışta menüye ulaşamazsa bırakılır, paketteki oyuna dönülür.
 */
class Guncel {
    static final String YER = "https://3b-generals.bozok8284.workers.dev/";
    static final int TABAN = 1; // paketteki doku ve yazı takımı; değişirse yeni APK gerekir
    interface Haber { void hazir(String surum); }

    final Context c;
    final SharedPreferences p;
    final File kok;
    final int paket;
    volatile int k;
    volatile boolean calisiyor;
    long son = -3600000L;

    Guncel(Context c) {
        this.c = c;
        p = c.getSharedPreferences("guncel", 0);
        kok = new File(c.getFilesDir(), "guncel");
        int v = 0;
        try { v = c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionCode; } catch (Exception e) { }
        paket = v;
        sec();
    }

    /** Kullanılacak sürümü seçer; açılışta ve yenilemede çağrılır. */
    void sec() {
        int s = p.getInt("k", 0), d = p.getInt("dene", 0);
        if (s > paket && d >= 3) { p.edit().putInt("kotu", s).putInt("k", 0).putInt("dene", 0).commit(); s = 0; }
        if (s <= paket || !new File(kok, "" + s).isDirectory()) s = 0;
        k = s;
        if (s > 0) p.edit().putInt("dene", p.getInt("dene", 0) + 1).commit();
        File[] L = kok.listFiles();
        if (L != null && !calisiyor) for (File f : L) if (!f.getName().equals("" + s)) sil(f);
    }

    /** Sayfa menüye ulaştı: bu sürüm sağlam. */
    void saglam() { p.edit().putInt("dene", 0).apply(); }

    InputStream ac(String y) throws IOException {
        if (k > 0 && ad(y)) { File f = new File(new File(kok, "" + k), y); if (f.isFile()) return new FileInputStream(f); }
        return c.getAssets().open("oyun/" + y);
    }

    static boolean ad(String y) { return y.matches("[a-z0-9-]{1,40}\\.(js|html|png)"); }

    void bak(final Haber h) {
        long t = android.os.SystemClock.elapsedRealtime();
        if (calisiyor || t - son < 600000L) return;
        son = t; calisiyor = true;
        Thread q = new Thread() { public void run() {
            try { String v = indir(); if (v != null) h.hazir(v); } catch (Exception e) { } finally { calisiyor = false; }
        } };
        q.setPriority(Thread.MIN_PRIORITY);
        q.start();
    }

    String indir() throws Exception {
        byte[] l = al("guncel/liste.json", 200000), im = Base64.decode(al("guncel/imza.txt", 4000), Base64.DEFAULT);
        Signature g = Signature.getInstance("SHA256withRSA");
        g.initVerify(anahtar()); g.update(l);
        if (!g.verify(im)) return null;
        JSONObject o = new JSONObject(new String(l, "UTF-8"));
        int y = o.getInt("k");
        if (y <= Math.max(paket, k) || y == p.getInt("kotu", 0) || o.getInt("taban") != TABAN) return null;
        if (y == p.getInt("k", 0)) return o.getString("v"); // indirilmiş, sırasını bekliyor
        File d = new File(kok, y + ".yarim");
        d.mkdirs();
        JSONArray a = o.getJSONArray("android");
        for (int i = 0; i < a.length(); i++) {
            JSONArray f = a.getJSONArray(i);
            String n = f.getString(0), yol = f.getString(1), oz = f.getString(2);
            if (!ad(n) || !yol.matches("[a-z0-9/-]{1,60}\\.(js|png|txt)")) return null;
            File h = new File(d, n);
            if (h.isFile() && oz.equals(ozet(oku(new FileInputStream(h), 20000000)))) continue;
            byte[] b = null;
            try { b = oku(c.getAssets().open("oyun/" + n), 20000000); } catch (IOException e) { }
            if (b != null && oz.equals(ozet(b))) { h.delete(); continue; }
            try { b = oku(ac(n), 20000000); } catch (IOException e) { b = null; }
            if (b == null || !oz.equals(ozet(b))) b = al(yol, 20000000);
            if (!oz.equals(ozet(b))) return null;
            FileOutputStream w = new FileOutputStream(h);
            try { w.write(b); w.getFD().sync(); } finally { w.close(); }
        }
        File s = new File(kok, "" + y);
        sil(s);
        if (!d.renameTo(s)) return null;
        p.edit().putInt("k", y).putInt("dene", 0).commit();
        return o.getString("v");
    }

    /** Liste imzasının açık anahtarı (araclar/exe/acik.txt ile aynı). Uygulamayı mağaza başka anahtarla imzalasa da değişmez. */
    static final String ACIK = "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtZj0KuJqdw4EQlc8cGWASFeKWzJwYAjLB4UWyS7kteMNYb7ia0uzsvHK"
        + "X5nHzK7n/9L6vQJtGIB+QKknnCn8r46h+e3HV6XWzBaYNi9aafDSW/81mDg9CPDZ2iC8HhebUN2dGAB4yshejvKwBKPiuzlCywpX"
        + "WT6W80+PTOAe2xpaYTK+njaCFtl+XhEDIL1u8z2MwUHNd6YA2I8ROQ0xl6i8hcfnXYb02BYsZNsFa/ij4p2lx81WM0vIynHi+FoX"
        + "n0KQIo00ccbOdDyTgA+D6Hmqkf4UU5ww06Xr4K3SGKL5owDz05vPsTbEVuIyyOdDLzE8NWS7vOf3d1if5C9+kwIDAQAB";

    static PublicKey anahtar() throws Exception {
        return java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(Base64.decode(ACIK.getBytes("US-ASCII"), Base64.DEFAULT)));
    }

    static byte[] al(String y, int enCok) throws IOException {
        HttpURLConnection b = (HttpURLConnection) new URL(YER + y).openConnection();
        b.setConnectTimeout(8000); b.setReadTimeout(20000); b.setUseCaches(false); b.setInstanceFollowRedirects(false);
        try {
            if (b.getResponseCode() != 200) throw new IOException("yok");
            return oku(b.getInputStream(), enCok);
        } finally { b.disconnect(); }
    }

    static byte[] oku(InputStream g, int enCok) throws IOException {
        try {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] t = new byte[65536]; int n;
            while ((n = g.read(t)) > 0) { o.write(t, 0, n); if (o.size() > enCok) throw new IOException("büyük"); }
            return o.toByteArray();
        } finally { g.close(); }
    }

    static String ozet(byte[] b) throws Exception {
        StringBuilder s = new StringBuilder();
        for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format("%02x", x & 255));
        return s.toString();
    }

    static void sil(File f) { File[] L = f.listFiles(); if (L != null) for (File x : L) sil(x); f.delete(); }
}
