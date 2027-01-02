// Son Karargâh, Windows: tek dosyalık exe. Gömülü oyunu kullanıcının kendi klasörüne açar
// ve kendi tam ekran penceresinde gösterir (pencere.go). WebView2 yoksa Edge ya da Chrome'u oyun penceresi olarak başlatır.
// İnternet, kurulum ve yönetici izni gerekmez; internet varsa oyun kendini günceller (guncel.go).
package main

import (
	"archive/zip"
	"bytes"
	"crypto/sha256"
	_ "embed"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"syscall"
	"unsafe"
)

//go:embed paket.zip
var paket []byte

func ileti(s string) {
	t, _ := syscall.UTF16PtrFromString(s)
	b, _ := syscall.UTF16PtrFromString("Son Karargâh")
	syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW").Call(0, uintptr(unsafe.Pointer(t)), uintptr(unsafe.Pointer(b)), 0x30)
}

func ac(kok string) (string, error) {
	h := sha256.Sum256(paket)
	im := hex.EncodeToString(h[:])
	oyun, muhur := filepath.Join(kok, "oyun"), filepath.Join(kok, "surum.txt")
	sayfa := filepath.Join(oyun, "OYNA.html")
	if b, e := os.ReadFile(muhur); e == nil && string(b) == im {
		if _, e = os.Stat(sayfa); e == nil {
			return sayfa, nil
		}
	}
	z, e := zip.NewReader(bytes.NewReader(paket), int64(len(paket)))
	if e != nil {
		return "", e
	}
	os.Remove(muhur) // yarıda kalırsa sonraki açılış baştan yazar
	for _, f := range z.File {
		if f.FileInfo().IsDir() {
			continue
		}
		if !filepath.IsLocal(f.Name) {
			return "", errors.New("bozuk paket")
		}
		y := filepath.Join(oyun, f.Name)
		if e = os.MkdirAll(filepath.Dir(y), 0o755); e != nil {
			return "", e
		}
		if e = yaz(f, y); e != nil {
			return "", e
		}
	}
	return sayfa, os.WriteFile(muhur, []byte(im), 0o644)
}

func yaz(f *zip.File, y string) error {
	r, e := f.Open()
	if e != nil {
		return e
	}
	defer r.Close()
	w, e := os.Create(y)
	if e != nil {
		return e
	}
	if _, e = io.Copy(w, r); e != nil {
		w.Close()
		return e
	}
	return w.Close()
}

func main() {
	yerel := os.Getenv("LOCALAPPDATA")
	if yerel == "" {
		yerel = os.TempDir()
	}
	kok := filepath.Join(yerel, "KizilOva3B")
	g := &guncel{kok: kok}
	if g.basla() {
		os.Remove(filepath.Join(kok, "surum.txt"))
	}
	sayfa, e := ac(kok)
	if e != nil {
		ileti(fmt.Sprintf("Oyun dosyaları açılamadı. Diskte en az 100 MB boş yer olmalı.\n\n%v", e))
		return
	}
	g.uygula()
	g.say()
	p := filepath.ToSlash(sayfa)
	if !strings.HasPrefix(p, "/") {
		p = "/" + p
	}
	adres := (&url.URL{Scheme: "file", Path: p}).String()
	eski := func() { g.saglam(); tarayici(kok, adres, sayfa) }
	if !pencere(kok, adres, eski, g) {
		eski()
	}
}

// yedek yol: bilgisayarda WebView2 yoksa
func tarayici(kok, adres, sayfa string) {
	arg := []string{"--app=" + adres, "--user-data-dir=" + filepath.Join(kok, "kayit"), "--start-fullscreen", "--no-first-run",
		"--no-default-browser-check", "--autoplay-policy=no-user-gesture-required", "--force_high_performance_gpu", "--disable-features=Translate"}
	for _, t := range []string{`Microsoft\Edge\Application\msedge.exe`, `Google\Chrome\Application\chrome.exe`} {
		for _, d := range []string{"ProgramFiles(x86)", "ProgramFiles", "ProgramW6432", "LOCALAPPDATA"} {
			k := os.Getenv(d)
			if k == "" {
				continue
			}
			k = filepath.Join(k, t)
			if _, e := os.Stat(k); e == nil && exec.Command(k, arg...).Start() == nil {
				return
			}
		}
	}
	if exec.Command("rundll32", "url.dll,FileProtocolHandler", sayfa).Start() != nil {
		ileti("Tarayıcı bulunamadı. Microsoft Edge ya da Chrome kur, sonra yeniden dene.")
	}
}
