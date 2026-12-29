package main

import (
	"encoding/binary"
	"errors"
	"io"
	"net"
	"strings"
	"sync"
	"time"
)

/*
Aynı ağdaki iki cihaz arasında bağlantı. Android'deki Ag.java ile aynı düzen:

	TCP'de önce agIm, sonra her ileti 4 bayt boy + metin. Arama aynı kapıda UDP ile. Yalnız yerel ağ adresleri kabul edilir.
*/
const (
	agKapi = "47624"
	agIm   = "SONKARARGAH1"
	agEn   = 16 << 20
)

type ag struct {
	gel   func(tur, veri string)
	k     sync.Mutex
	c     net.Conn
	giden chan []byte
	l     net.Listener
	u     net.PacketConn
	ara   net.PacketConn
	no    int /* her kapatmada artar: eski bağlantının gecikmiş haberi yok sayılır */
}

func agYerel(a net.Addr) bool {
	h, _, e := net.SplitHostPort(a.String())
	if e != nil {
		return false
	}
	p := net.ParseIP(h)
	if p == nil {
		return false
	}
	if v := p.To4(); v != nil && v[0] == 100 && v[1]&0xC0 == 64 {
		return true
	}
	return p.IsPrivate() || p.IsLoopback() || p.IsLinkLocalUnicast()
}

func agAdres() (L []net.IP) {
	is, _ := net.Interfaces()
	for _, i := range is {
		if i.Flags&net.FlagUp == 0 || i.Flags&net.FlagLoopback != 0 {
			continue
		}
		as, _ := i.Addrs()
		for _, a := range as {
			if n, ok := a.(*net.IPNet); ok {
				if v := n.IP.To4(); v != nil && !v.IsLinkLocalUnicast() {
					L = append(L, v)
				}
			}
		}
	}
	return
}

func (g *ag) komut(op, v string) {
	switch op {
	case "kur":
		go g.kur(v)
	case "ara":
		go g.bul()
	case "gir":
		go g.gir(v)
	case "yaz":
		g.k.Lock()
		if g.giden != nil && len(v) <= agEn {
			select {
			case g.giden <- []byte(v):
			default: /* karşı taraf hiç okumuyor */
				g.c.Close()
			}
		}
		g.k.Unlock()
	case "kes":
		g.k.Lock()
		if g.c != nil {
			g.c.Close()
		}
		g.k.Unlock()
	case "kapat":
		g.kapat()
	}
}

func (g *ag) kapat() {
	g.k.Lock()
	defer g.k.Unlock()
	g.no++
	for _, c := range []io.Closer{g.l, g.u, g.ara, g.c} {
		if c != nil {
			c.Close()
		}
	}
	g.l, g.u, g.ara, g.c, g.giden = nil, nil, nil, nil, nil
}

func (g *ag) kur(bilgi string) {
	g.kapat()
	l, e := net.Listen("tcp4", ":"+agKapi)
	if e != nil {
		g.gel("hata", "Oyun kurulamadı, bu cihazda başka bir Son Karargâh açık olabilir")
		return
	}
	u, _ := net.ListenPacket("udp4", ":"+agKapi)
	g.k.Lock()
	g.l, g.u = l, u
	no := g.no
	g.k.Unlock()
	if u != nil {
		go func() {
			b := make([]byte, 64)
			for {
				n, a, e := u.ReadFrom(b)
				if e != nil {
					if errors.Is(e, net.ErrClosed) {
						return
					}
					time.Sleep(20 * time.Millisecond)
					continue
				}
				if string(b[:n]) == agIm+"?" && agYerel(a) {
					u.WriteTo([]byte(agIm+"!"+bilgi), a)
				}
			}
		}()
	}
	s := []string{}
	for _, a := range agAdres() {
		s = append(s, a.String())
	}
	g.gel("hazir", strings.Join(s, ","))
	for {
		c, e := l.Accept()
		if e != nil {
			return
		}
		go func() {
			if !agYerel(c.RemoteAddr()) {
				c.Close()
				return
			}
			c.SetDeadline(time.Now().Add(4 * time.Second))
			b := make([]byte, len(agIm))
			if _, e := io.ReadFull(c, b); e != nil || string(b) != agIm {
				c.Close()
				return
			}
			g.bagla(c, no, true)
		}()
	}
}

func agUc(c net.Conn) string { h, _, _ := net.SplitHostPort(c.RemoteAddr().String()); return h }

func (g *ag) bagla(c net.Conn, no int, sunan bool) {
	c.SetDeadline(time.Time{})
	g.k.Lock()
	/* yer doluysa yalnız aynı cihaz yeniden bağlanabilir */
	if g.no != no || g.c != nil && !(sunan && agUc(g.c) == agUc(c)) {
		g.k.Unlock()
		c.Close()
		return
	}
	if g.c != nil {
		g.c.Close()
	}
	q := make(chan []byte, 512)
	g.c, g.giden = c, q
	g.k.Unlock()
	g.gel("bagli", agUc(c))
	bit := make(chan struct{})
	go func() {
		for {
			select {
			case b := <-q:
				h := make([]byte, 4, 4+len(b))
				binary.BigEndian.PutUint32(h, uint32(len(b)))
				c.SetWriteDeadline(time.Now().Add(90 * time.Second))
				if _, e := c.Write(append(h, b...)); e != nil {
					c.Close()
					return
				}
			case <-bit:
				return
			}
		}
	}()
	h := make([]byte, 4)
	for {
		if _, e := io.ReadFull(c, h); e != nil {
			break
		}
		n := binary.BigEndian.Uint32(h)
		if n > agEn {
			break
		}
		b := make([]byte, n)
		if _, e := io.ReadFull(c, b); e != nil {
			break
		}
		g.k.Lock()
		su := g.c == c
		g.k.Unlock()
		if !su {
			break
		}
		g.gel("mesaj", string(b))
	}
	close(bit)
	c.Close()
	g.k.Lock()
	su := g.c == c
	if su {
		g.c, g.giden = nil, nil
	}
	g.k.Unlock()
	if su {
		g.gel("koptu", "")
	}
}

func (g *ag) gir(ip string) {
	g.kapat()
	g.k.Lock()
	no := g.no
	g.k.Unlock()
	p := net.ParseIP(strings.TrimSpace(ip))
	if p == nil || p.To4() == nil {
		g.gel("hata", "Adres 192.168.1.20 gibi olmalı")
		return
	}
	c, e := net.DialTimeout("tcp4", net.JoinHostPort(p.String(), agKapi), 5*time.Second)
	if e != nil {
		g.gel("hata", "Bağlanılamadı. Aynı Wi-Fi'da mısınız? PC kurduysa Windows'un sorduğu izne evet denmeli")
		return
	}
	if !agYerel(c.RemoteAddr()) {
		c.Close()
		g.gel("hata", "Bu adres aynı ağda değil")
		return
	}
	c.Write([]byte(agIm))
	g.bagla(c, no, false)
}

/* ağdaki bütün adreslere sorar: yayın iletisini kesen modemlerde de bulur */
func (g *ag) bul() {
	u, e := net.ListenPacket("udp4", ":0")
	if e != nil {
		g.gel("arandi", "")
		return
	}
	g.k.Lock()
	if g.ara != nil {
		g.ara.Close()
	}
	g.ara = u
	g.k.Unlock()
	go func() {
		for t := 0; t < 2; t++ {
			H := map[string]bool{"255.255.255.255": true, "127.0.0.1": true}
			for _, a := range agAdres() {
				if !a.IsPrivate() {
					continue
				}
				for i := 1; i < 255; i++ {
					H[net.IPv4(a[0], a[1], a[2], byte(i)).String()] = true
				}
			}
			i := 0
			for h := range H {
				if _, e := u.WriteTo([]byte(agIm+"?"), &net.UDPAddr{IP: net.ParseIP(h), Port: 47624}); errors.Is(e, net.ErrClosed) {
					return
				}
				if i++; i%16 == 0 {
					time.Sleep(4 * time.Millisecond)
				}
			}
			time.Sleep(700 * time.Millisecond)
		}
	}()
	son := time.Now().Add(2500 * time.Millisecond)
	b := make([]byte, 512)
	G := map[string]bool{}
	for time.Now().Before(son) {
		u.SetReadDeadline(son)
		n, a, e := u.ReadFrom(b)
		if e != nil {
			if errors.Is(e, net.ErrClosed) {
				break
			}
			continue /* Windows, kapalı kapıdan dönen haberi hata sayar */
		}
		s := string(b[:n])
		h, _, _ := net.SplitHostPort(a.String())
		if strings.HasPrefix(s, agIm+"!") && agYerel(a) && !G[h] {
			G[h] = true
			g.gel("bulundu", h+"|"+s[len(agIm)+1:])
		}
	}
	u.Close()
	g.gel("arandi", "")
}
