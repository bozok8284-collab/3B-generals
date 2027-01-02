package com.kizilova.oyun;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;

/** Oyunu uygulamanın içindeki dosyalardan tam ekran açar; internet gerekmez, varsa kendini günceller. */
public class Oyun extends Activity {
    static final String ALAN = "oyun.kizilova.invalid", KOK = "https://" + ALAN + "/";
    WebView w;
    ValueCallback<Uri[]> dosya;
    int hz = 60;
    Ag ag;
    Guncel gun;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            try { // çentiğin yanını da kullan (alan API 28 ile geldi)
                WindowManager.LayoutParams p = getWindow().getAttributes();
                WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(p, 1);
                getWindow().setAttributes(p);
            } catch (Exception e) { }
        }
        hizliEkran();
        gun = new Guncel(getApplicationContext());
        kur();
    }

    /** Ekranın en yüksek yenileme hızını ister (120 Hz telefonlarda sistem yoksa 60'ta bırakabilir). */
    void hizliEkran() {
        android.view.Display e = getWindowManager().getDefaultDisplay();
        android.view.Display.Mode s = e.getMode(), en = s;
        for (android.view.Display.Mode m : e.getSupportedModes())
            if (m.getPhysicalWidth() == s.getPhysicalWidth() && m.getPhysicalHeight() == s.getPhysicalHeight() && m.getRefreshRate() > en.getRefreshRate()) en = m;
        WindowManager.LayoutParams p = getWindow().getAttributes();
        hz = Math.round(en.getRefreshRate());
        p.preferredDisplayModeId = en.getModeId();
        getWindow().setAttributes(p);
    }

    void kur() {
        w = new WebView(this);
        w.setBackgroundColor(0xff000000);
        w.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        w.setWebViewClient(new Istemci());
        w.setWebChromeClient(new Secici());
        ag = new Ag(new Ag.Cikis() {
            public void gel(final String t, final String v) {
                runOnUiThread(new Runnable() { public void run() {
                    if (w != null) w.evaluateJavascript("window.agGel&&agGel('" + t + "'," + org.json.JSONObject.quote(v) + ")", null);
                } });
            }
        });
        w.addJavascriptInterface(new Kopru(ag), "AGN");
        setContentView(w);
        tamEkran();
        w.loadUrl(KOK + "index.html?hz=" + hz);
    }

    void bak() {
        gun.bak(new Guncel.Haber() { public void hazir(final String v) {
            runOnUiThread(new Runnable() { public void run() {
                if (w != null) w.evaluateJavascript("window.gunHazir&&gunHazir(" + org.json.JSONObject.quote(v) + ")", null);
            } });
        } });
    }

    /** Sayfanın ağ parçasına açılan tek kapısı (çok oyunculu savaş). */
    class Kopru {
        final Ag ag;
        Kopru(Ag a) { ag = a; }
        @android.webkit.JavascriptInterface
        public void ag(String op, String v) { if (op != null) ag.komut(op, v == null ? "" : v); }
        /** Oyun menüye ulaştı; yeni sürüm aranır. */
        @android.webkit.JavascriptInterface
        public void hazir() { gun.saglam(); bak(); }
        /** İnen sürüme geç: sayfa yeni dosyalarla baştan açılır. */
        @android.webkit.JavascriptInterface
        public void yenile() {
            runOnUiThread(new Runnable() { public void run() {
                if (w == null) return;
                ag.komut("kapat", ""); gun.sec(); w.clearCache(true); w.loadUrl(KOK + "index.html?hz=" + hz);
            } });
        }
        /** Yasaklanan oyuncu oyunu silip kursa da tanınsın: cihaz numarasının geri çevrilemez özeti. */
        @android.webkit.JavascriptInterface
        public String kimlik() {
            try {
                String a = android.provider.Settings.Secure.getString(getContentResolver(), android.provider.Settings.Secure.ANDROID_ID);
                if (a == null || a.length() < 8) return "";
                StringBuilder s = new StringBuilder("a");
                for (byte x : java.security.MessageDigest.getInstance("SHA-256").digest(("son-karargah:" + a).getBytes("UTF-8"))) s.append(String.format("%02x", x & 255));
                return s.toString();
            } catch (Exception e) { return ""; }
        }
    }

    class Istemci extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!ALAN.equals(u.getHost())) return null;
            String y = u.getPath() == null ? "" : u.getPath().replaceFirst("^/+", "");
            try {
                return new WebResourceResponse(tur(y), tur(y).startsWith("text") ? "utf-8" : null, gun.ac(y));
            } catch (IOException e) {
                return new WebResourceResponse("text/plain", "utf-8", 404, "Yok", null, new ByteArrayInputStream(new byte[0]));
            }
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, String url) {
            if (url.startsWith(KOK)) return false;
            try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { }
            return true;
        }

        /** Bellek yetmeyip çizim süreci ölürse uygulama kapanmaz, oyun yeniden açılır (API 26+). */
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            if (v == w) { ag.komut("kapat", ""); v.destroy(); kur(); }
            return true;
        }
    }

    /** Ayarlar'daki "marşını seç" düğmesi için telefonun dosya seçicisini açar. */
    class Secici extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> c, FileChooserParams p) {
            if (dosya != null) dosya.onReceiveValue(null);
            dosya = c;
            try {
                startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("audio/*"), 1);
            } catch (Exception e) { dosya = null; c.onReceiveValue(null); }
            return true;
        }
    }

    @Override
    protected void onActivityResult(int no, int sonuc, Intent d) {
        if (no != 1 || dosya == null) return;
        dosya.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(sonuc, d));
        dosya = null;
    }

    static String tur(String y) {
        if (y.endsWith(".html")) return "text/html";
        if (y.endsWith(".js")) return "text/javascript";
        if (y.endsWith(".css")) return "text/css";
        if (y.endsWith(".jpg")) return "image/jpeg";
        if (y.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    void tamEkran() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
            | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) tamEkran(); }
    @Override protected void onPause() { w.onPause(); w.pauseTimers(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); w.resumeTimers(); w.onResume(); tamEkran(); bak(); }
    @Override protected void onDestroy() { ag.komut("kapat", ""); w.destroy(); w = null; super.onDestroy(); }

    /** Geri tuşu: savaştayken menüyü açar, menüdeyken uygulamayı arkaya alır. */
    @Override
    public void onBackPressed() {
        w.evaluateJavascript("(function(){var v=document.getElementById('veil'),m=document.getElementById('menu');if(v&&v.hidden&&m){m.click();return 1}return 0})()",
            new android.webkit.ValueCallback<String>() {
                public void onReceiveValue(String s) { if (!"1".equals(s)) moveTaskToBack(true); }
            });
    }
}
