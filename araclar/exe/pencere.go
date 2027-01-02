package main

import (
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"os"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"syscall"
	"unsafe"

	webview2 "github.com/jchv/go-webview2"
	"github.com/jchv/go-webview2/webviewloader"
	"golang.org/x/sys/windows/registry"
)

var (
	u32      = syscall.NewLazyDLL("user32.dll")
	stilAl   = u32.NewProc("GetWindowLongPtrW")
	stilKoy  = u32.NewProc("SetWindowLongPtrW")
	yerKoy   = u32.NewProc("SetWindowPos")
	ekranBul = u32.NewProc("MonitorFromWindow")
	ekranBil = u32.NewProc("GetMonitorInfoW")
	olcu     = u32.NewProc("GetSystemMetrics")
	oneAl    = u32.NewProc("SetForegroundWindow")
)

type dort struct{ L, T, R, B int32 }
type ekran struct {
	Boy     uint32
	Tam, Is dort
	Bayrak  uint32
}

const cerceve = 0x00CF0000 // başlık, kenar, küçült ve büyüt düğmeleri

/* kütüphane hata olunca süreci kapatır; kapanmadan önce oyun eski yolla açılsın */
type yedekli struct{ f func() }

func (y *yedekli) Write(b []byte) (int, error) {
	if y.f != nil && strings.Contains(string(b), "failed") {
		f := y.f
		y.f = nil
		f()
	}
	return len(b), nil
}

/* önceki sürümün kayıtları (Edge penceresi) ilk açılışta yeni pencereye taşınır */
func tasi(eski, yeni string) {
	if _, e := os.Stat(yeni); e == nil {
		return
	}
	for _, k := range []string{"Local Storage", "IndexedDB"} {
		kok := filepath.Join(eski, "Default", k)
		filepath.Walk(kok, func(p string, i os.FileInfo, e error) error {
			if e != nil || i.IsDir() || i.Name() == "LOCK" {
				return nil
			}
			r, e := filepath.Rel(kok, p)
			if e != nil {
				return nil
			}
			h := filepath.Join(yeni, "Default", k, r)
			if os.MkdirAll(filepath.Dir(h), 0o755) != nil {
				return nil
			}
			a, e := os.Open(p)
			if e != nil {
				return nil
			}
			defer a.Close()
			if b, e := os.Create(h); e == nil {
				io.Copy(b, a)
				b.Close()
			}
			return nil
		})
	}
}

/* oyunun kendi penceresi: tarayıcı açılmaz, sayfayı Windows'un hazır WebView2 parçası bu pencerenin içine çizer */
func pencere(kok, adres string, yedek func(), gu *guncel) (oldu bool) {
	runtime.LockOSThread()
	acik := false
	defer func() { /* parça pencereyi kuramazsa çökmek yerine yedek yola dön */
		if recover() != nil {
			oldu = acik
		}
	}()
	log.SetFlags(0)
	log.SetOutput(&yedekli{yedek})
	dll := filepath.Join(kok, "WebView2Loader.dll")
	if b, e := os.ReadFile(dll); e != nil || string(b) != string(webviewloader.WebView2Loader) {
		if e = os.WriteFile(dll, webviewloader.WebView2Loader, 0o644); e != nil {
			return false
		}
	}
	if _, e := syscall.LoadLibrary(dll); e != nil {
		return false
	}
	if v, e := webviewloader.GetInstalledVersion(); e != nil || v == "" {
		return false
	}
	veri := filepath.Join(kok, "pencere")
	tasi(filepath.Join(kok, "kayit"), filepath.Join(veri, "EBWebView"))
	os.Setenv("WEBVIEW2_DEFAULT_BACKGROUND_COLOR", "0xFF0C0F0C")
	os.Setenv("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS", strings.TrimSpace("--autoplay-policy=no-user-gesture-required --force_high_performance_gpu --disable-background-timer-throttling --disable-renderer-backgrounding --disable-backgrounding-occluded-windows --disable-features=Translate,msSmartScreenProtection,CalculateNativeWinOcclusion "+os.Getenv("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS")))
	g, _, _ := olcu.Call(0)
	y, _, _ := olcu.Call(1)
	w := webview2.NewWithOptions(webview2.WebViewOptions{DataPath: veri, AutoFocus: true,
		WindowOptions: webview2.WindowOptions{Title: "Son Karargâh", Width: uint(g), Height: uint(y), IconId: 1, Center: true}})
	if w == nil {
		return false
	}
	acik = true
	h := uintptr(w.Window())
	/* görev çubuğu simgesi: exe'nin içindeki "APP" */
	ad, _ := syscall.UTF16PtrFromString("APP")
	mod, _, _ := syscall.NewLazyDLL("kernel32.dll").NewProc("GetModuleHandleW").Call(0)
	for i, n := range []uintptr{16, 32} {
		if s, _, _ := u32.NewProc("LoadImageW").Call(mod, uintptr(unsafe.Pointer(ad)), 1, n, n, 0); s != 0 {
			u32.NewProc("SendMessageW").Call(h, 0x80, uintptr(i), s)
		}
	}
	tam := false
	gec := func() {
		tam = !tam
		var m ekran
		m.Boy = uint32(unsafe.Sizeof(m))
		e, _, _ := ekranBul.Call(h, 2)
		ekranBil.Call(e, uintptr(unsafe.Pointer(&m)))
		s, _, _ := stilAl.Call(h, ^uintptr(15))
		d := m.Tam
		if tam {
			s &^= cerceve
		} else {
			s |= cerceve
			d = m.Is
			a, b := (d.R-d.L)/10, (d.B-d.T)/10
			d = dort{d.L + a, d.T + b, d.R - a, d.B - b}
		}
		stilKoy.Call(h, ^uintptr(15), s)
		yerKoy.Call(h, 0, uintptr(d.L), uintptr(d.T), uintptr(d.R-d.L), uintptr(d.B-d.T), 0x0060)
	}
	gec()
	w.Bind("pcTam", func() { w.Dispatch(gec) })
	w.Bind("pcCik", func() { w.Dispatch(w.Destroy) })
	/* çok oyunculu savaş */
	n := &ag{gel: func(t, v string) {
		b, _ := json.Marshal(v)
		w.Dispatch(func() { w.Eval("window.agGel&&agGel('" + t + "'," + string(b) + ")") })
	}}
	defer n.kapat()
	w.Bind("agN", func(op, v string) { n.komut(op, v) })
	/* oyun menüye ulaşınca yeni sürüm aranır, inince sayfaya haber verilir */
	w.Bind("pcHazir", func() {
		gu.saglam()
		go func() {
			if v := gu.bak(); v != "" {
				b, _ := json.Marshal(v)
				w.Dispatch(func() { w.Eval("window.gunHazir&&gunHazir(" + string(b) + ")") })
			}
		}()
	})
	w.Bind("pcYenile", func() {
		w.Dispatch(func() {
			if gu.uygula() {
				gu.say()
				n.komut("kapat", "")
				w.Navigate(adres + "?" + strconv.Itoa(gu.simdi()))
			}
		})
	})
	/* tarayıcı kısayolları oyunu yenilemesin, büyütmesin */
	w.Init(`addEventListener('keydown',e=>{const k=e.key;if(k=='F11'||k=='Enter'&&e.altKey){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)pcTam()}else if(k=='F5'||k=='F3'||k=='F7'||e.ctrlKey&&/^[rpfgjuo+=0-]$/i.test(k)&&!/^(Digit|Numpad)[1-9]$/.test(e.code))e.preventDefault()},true);addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{capture:true,passive:false})`)
	/* yasaklanan oyuncu tanınsın: Windows kurulum numarasının geri çevrilemez özeti */
	if k, e := registry.OpenKey(registry.LOCAL_MACHINE, `SOFTWARE\Microsoft\Cryptography`, registry.QUERY_VALUE|registry.WOW64_64KEY); e == nil {
		if g, _, e := k.GetStringValue("MachineGuid"); e == nil && len(g) > 8 {
			w.Init(fmt.Sprintf("window.__cih='p%x'", sha256.Sum256([]byte("son-karargah:"+g))))
		}
		k.Close()
	}
	w.Navigate(adres)
	oneAl.Call(h)
	w.Run()
	return true
}
