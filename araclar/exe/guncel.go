package main

import (
	"context"
	"crypto"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/x509"
	_ "embed"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"encoding/pem"
	"errors"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"
)

/*
Oyun kendini günceller, exe yeniden indirilmez. Listenin imzası içerideki açık anahtarla, her dosya
özetiyle doğrulanır. Dosyalar önce "yeni" klasörüne iner, oyun açılırken ya da menüdeyken yerine konur.
Yeni sürüm üç açılışta menüye ulaşamazsa exe'nin içindeki oyuna dönülür.
*/
const guYer = "https://3b-generals.bozok8284.workers.dev/"
const guTaban = 1 // paketteki doku ve yazı takımı; değişirse yeni exe gerekir

//go:embed acik.txt
var guAcik []byte
var surumKod = "0" // derlerken yazılır (pc.sh)

var (
	guAd  = regexp.MustCompile(`^(oyun/)?[A-Za-z0-9-]{1,40}\.(js|html|png)$`)
	guYol = regexp.MustCompile(`^[a-z0-9/-]{1,60}\.(js|png|txt)$`)
	guAl  = guIndir
)

type guListe struct {
	K     int        `json:"k"`
	V     string     `json:"v"`
	Taban int        `json:"taban"`
	PC    [][]string `json:"pc"`
}

type guncel struct {
	kok string
	m   sync.Mutex
	son time.Time
}

func (g *guncel) sayi(ad string) int {
	b, _ := os.ReadFile(filepath.Join(g.kok, ad))
	n, _ := strconv.Atoi(strings.TrimSpace(string(b)))
	return n
}
func (g *guncel) koy(ad string, n int) {
	os.WriteFile(filepath.Join(g.kok, ad), []byte(strconv.Itoa(n)), 0o644)
}

/* şu an oynanan sürüm */
func (g *guncel) simdi() int {
	n, _ := strconv.Atoi(surumKod)
	return max(n, g.sayi("guncel.txt"))
}

/* açılışta: bozuk çıkan sürüm bırakılır. Doğruysa exe'nin içindeki oyun baştan açılmalı */
func (g *guncel) basla() (sifirla bool) {
	pk, _ := strconv.Atoi(surumKod)
	k := g.sayi("guncel.txt")
	if k > 0 && k <= pk { // exe daha yeni
		g.sil()
		return true
	}
	if k > 0 && g.sayi("dene.txt") >= 3 {
		g.koy("kotu.txt", k)
		g.sil()
		return true
	}
	return false
}
func (g *guncel) sil() {
	os.Remove(filepath.Join(g.kok, "guncel.txt"))
	os.Remove(filepath.Join(g.kok, "dene.txt"))
	os.RemoveAll(filepath.Join(g.kok, "yeni"))
}
func (g *guncel) say() {
	if g.sayi("guncel.txt") > 0 {
		g.koy("dene.txt", g.sayi("dene.txt")+1)
	}
}
func (g *guncel) saglam() { os.Remove(filepath.Join(g.kok, "dene.txt")) }

func guDogru(liste, imza []byte) bool {
	b, _ := pem.Decode(guAcik)
	if b == nil {
		return false
	}
	a, e := x509.ParsePKIXPublicKey(b.Bytes)
	r, ok := a.(*rsa.PublicKey)
	if e != nil || !ok {
		return false
	}
	i, e := base64.StdEncoding.DecodeString(strings.TrimSpace(string(imza)))
	h := sha256.Sum256(liste)
	return e == nil && rsa.VerifyPKCS1v15(r, crypto.SHA256, h[:], i) == nil
}

func guOzet(b []byte) string { h := sha256.Sum256(b); return hex.EncodeToString(h[:]) }

func guIndir(yol string, enCok int64) ([]byte, error) {
	c, iptal := context.WithTimeout(context.Background(), 90*time.Second)
	defer iptal()
	q, e := http.NewRequestWithContext(c, "GET", guYer+yol, nil)
	if e != nil {
		return nil, e
	}
	q.Header.Set("Cache-Control", "no-cache")
	r, e := (&http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}).Do(q)
	if e != nil {
		return nil, e
	}
	defer r.Body.Close()
	if r.StatusCode != 200 {
		return nil, errors.New("yok")
	}
	b, e := io.ReadAll(io.LimitReader(r.Body, enCok+1))
	if e == nil && int64(len(b)) > enCok {
		e = errors.New("büyük")
	}
	return b, e
}

/* yeni sürüm varsa indirir; hazırsa adını döndürür */
func (g *guncel) bak() string {
	g.m.Lock()
	defer g.m.Unlock()
	if time.Since(g.son) < 10*time.Minute {
		return ""
	}
	g.son = time.Now()
	l, e := guAl("guncel/liste.json", 200000)
	if e != nil {
		return ""
	}
	im, e := guAl("guncel/imza.txt", 4000)
	if e != nil || !guDogru(l, im) {
		return ""
	}
	var o guListe
	if json.Unmarshal(l, &o) != nil || o.Taban != guTaban || o.K <= g.simdi() || o.K == g.sayi("kotu.txt") {
		return ""
	}
	y := filepath.Join(g.kok, "yeni")
	if g.sayi(filepath.Join("yeni", "tamam.txt")) == o.K {
		return o.V
	}
	os.Remove(filepath.Join(y, "tamam.txt"))
	os.MkdirAll(filepath.Join(y, "d", "oyun"), 0o755)
	for _, f := range o.PC {
		if len(f) < 3 || !guAd.MatchString(f[0]) || !guYol.MatchString(f[1]) {
			return ""
		}
		h := filepath.Join(y, "d", filepath.FromSlash(f[0]))
		if b, e := os.ReadFile(h); e == nil && guOzet(b) == f[2] {
			continue
		}
		b, e := os.ReadFile(filepath.Join(g.kok, "oyun", filepath.FromSlash(f[0])))
		if e == nil && guOzet(b) == f[2] {
			os.Remove(h)
			continue
		}
		if b, e = guAl(f[1], 20000000); e != nil || guOzet(b) != f[2] {
			return ""
		}
		if os.WriteFile(h, b, 0o644) != nil {
			return ""
		}
	}
	g.koy(filepath.Join("yeni", "tamam.txt"), o.K)
	return o.V
}

/* inen dosyaları yerine koyar; yarıda kalırsa sonraki açılış baştan dener */
func (g *guncel) uygula() bool {
	g.m.Lock()
	defer g.m.Unlock()
	y := filepath.Join(g.kok, "yeni")
	k := g.sayi(filepath.Join("yeni", "tamam.txt"))
	if k <= g.simdi() {
		if k > 0 {
			os.RemoveAll(y)
		}
		return false
	}
	d := filepath.Join(y, "d")
	e := filepath.Walk(d, func(p string, i os.FileInfo, e error) error {
		if e != nil || i.IsDir() {
			return e
		}
		r, e := filepath.Rel(d, p)
		if e != nil {
			return e
		}
		b, e := os.ReadFile(p)
		if e != nil {
			return e
		}
		return os.WriteFile(filepath.Join(g.kok, "oyun", r), b, 0o644)
	})
	if e != nil {
		return false
	}
	g.koy("guncel.txt", k)
	os.Remove(filepath.Join(g.kok, "dene.txt"))
	os.RemoveAll(y)
	return true
}
