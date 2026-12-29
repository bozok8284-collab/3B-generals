package com.kizilova.oyun;

import java.io.*;
import java.net.*;
import java.util.*;
import java.util.concurrent.ArrayBlockingQueue;

/** Aynı ağdaki iki cihaz arasında bağlantı. PC'deki ag.go ile aynı düzen: TCP'de önce IM, sonra her ileti 4 bayt boy + metin. */
public class Ag {
    public interface Cikis { void gel(String tur, String veri); }
    static final int KAPI = 47624, EN = 16 << 20;
    static final String IM = "SONKARARGAH1";
    final Cikis cikis;
    ServerSocket l; DatagramSocket u, ara; Socket c; ArrayBlockingQueue<byte[]> giden; int no;

    public Ag(Cikis k) { cikis = k; }

    static byte[] b(String s) { try { return s.getBytes("UTF-8"); } catch (UnsupportedEncodingException e) { return new byte[0]; } }
    static String s(byte[] b, int n) { try { return new String(b, 0, n, "UTF-8"); } catch (UnsupportedEncodingException e) { return ""; } }
    static void kapa(Closeable k) { if (k != null) try { k.close(); } catch (IOException e) { } }
    static boolean yerel(InetAddress a) {
        byte[] q = a.getAddress();
        return a.isSiteLocalAddress() || a.isLoopbackAddress() || a.isLinkLocalAddress() || q.length == 4 && q[0] == 100 && (q[1] & 0xC0) == 64;
    }
    static List<InetAddress> adres() {
        List<InetAddress> L = new ArrayList<InetAddress>();
        try {
            for (NetworkInterface i : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!i.isUp() || i.isLoopback()) continue;
                for (InetAddress a : Collections.list(i.getInetAddresses()))
                    if (a instanceof Inet4Address && !a.isLinkLocalAddress() && yerel(a)) L.add(a);
            }
        } catch (Exception e) { }
        return L;
    }
    static void is(Runnable r) { Thread t = new Thread(r, "ag"); t.setDaemon(true); t.start(); }

    public void komut(String op, final String v) {
        if (op.equals("kur")) is(new Runnable() { public void run() { kur(v); } });
        else if (op.equals("ara")) is(new Runnable() { public void run() { bul(); } });
        else if (op.equals("gir")) is(new Runnable() { public void run() { gir(v); } });
        else if (op.equals("yaz")) {
            byte[] q = b(v);
            Socket dolu = null;
            synchronized (this) { if (giden != null && q.length <= EN && !giden.offer(q)) dolu = c; }
            kapaArkada(dolu);
        } else if (op.equals("kes")) { Socket k; synchronized (this) { k = c; } kapaArkada(k); }
        else if (op.equals("kapat")) is(new Runnable() { public void run() { kapat(); } });
    }
    static void kapaArkada(final Socket k) { if (k != null) is(new Runnable() { public void run() { kapa(k); } }); }

    synchronized void kapat() {
        no++;
        kapa(l); kapa(c);
        if (u != null) u.close();
        if (ara != null) ara.close();
        l = null; c = null; u = null; ara = null; giden = null;
    }

    void kur(final String bilgi) {
        final ServerSocket L; final int n;
        synchronized (this) {
            kapat();
            n = no;
            try {
                L = new ServerSocket();
                L.setReuseAddress(true);
                L.bind(new InetSocketAddress(KAPI));
            } catch (IOException e) { cikis.gel("hata", "Oyun kurulamadı, bu cihazda başka bir Son Karargâh açık olabilir"); return; }
            l = L;
            try { u = new DatagramSocket(KAPI); } catch (IOException e) { u = null; }
        }
        final DatagramSocket U = u;
        if (U != null) is(new Runnable() { public void run() {
            byte[] q = new byte[64];
            while (!U.isClosed()) try {
                DatagramPacket p = new DatagramPacket(q, q.length);
                U.receive(p);
                if (s(q, p.getLength()).equals(IM + "?") && yerel(p.getAddress())) {
                    byte[] y = b(IM + "!" + bilgi);
                    U.send(new DatagramPacket(y, y.length, p.getSocketAddress()));
                }
            } catch (IOException e) { if (!U.isClosed()) try { Thread.sleep(20); } catch (InterruptedException x) { return; } }
        } });
        StringBuilder a = new StringBuilder();
        for (InetAddress i : adres()) a.append(a.length() > 0 ? "," : "").append(i.getHostAddress());
        cikis.gel("hazir", a.toString());
        while (true) {
            final Socket k;
            try { k = L.accept(); } catch (IOException e) { return; }
            is(new Runnable() { public void run() {
                try {
                    if (!yerel(k.getInetAddress())) { kapa(k); return; }
                    k.setSoTimeout(4000);
                    byte[] q = new byte[IM.length()];
                    new DataInputStream(k.getInputStream()).readFully(q);
                    if (!s(q, q.length).equals(IM)) { kapa(k); return; }
                    bagla(k, n, true);
                } catch (IOException e) { kapa(k); }
            } });
        }
    }

    void bagla(final Socket k, int n, boolean sunan) throws IOException {
        k.setSoTimeout(0);
        k.setTcpNoDelay(true);
        final ArrayBlockingQueue<byte[]> q = new ArrayBlockingQueue<byte[]>(512);
        synchronized (this) {
            /* yer doluysa yalnız aynı cihaz yeniden bağlanabilir */
            if (no != n || c != null && !(sunan && c.getInetAddress().equals(k.getInetAddress()))) { kapa(k); return; }
            kapa(c);
            c = k; giden = q;
        }
        cikis.gel("bagli", k.getInetAddress().getHostAddress());
        final byte[] son = new byte[0];
        is(new Runnable() { public void run() {
            try {
                DataOutputStream o = new DataOutputStream(new BufferedOutputStream(k.getOutputStream(), 1 << 16));
                while (true) {
                    byte[] y = q.take();
                    if (y == son) return;
                    o.writeInt(y.length); o.write(y);
                    if (q.isEmpty()) o.flush();
                }
            } catch (Exception e) { kapa(k); }
        } });
        try {
            DataInputStream g = new DataInputStream(new BufferedInputStream(k.getInputStream(), 1 << 16));
            while (true) {
                int boy = g.readInt();
                if (boy < 0 || boy > EN) break;
                byte[] y = new byte[boy];
                g.readFully(y);
                synchronized (this) { if (c != k) break; }
                cikis.gel("mesaj", s(y, boy));
            }
        } catch (IOException e) { }
        kapa(k);
        q.clear(); q.offer(son);
        boolean su;
        synchronized (this) { su = c == k; if (su) { c = null; giden = null; } }
        if (su) cikis.gel("koptu", "");
    }

    void gir(String ip) {
        int n;
        synchronized (this) { kapat(); n = no; }
        ip = ip.trim();
        if (!ip.matches("\\d{1,3}(\\.\\d{1,3}){3}")) { cikis.gel("hata", "Adres 192.168.1.20 gibi olmalı"); return; }
        Socket k = new Socket(Proxy.NO_PROXY);
        try {
            InetAddress a = InetAddress.getByName(ip);
            if (!yerel(a)) { cikis.gel("hata", "Bu adres aynı ağda değil"); return; }
            k.connect(new InetSocketAddress(a, KAPI), 5000);
            k.getOutputStream().write(b(IM));
        } catch (IOException e) {
            kapa(k);
            cikis.gel("hata", "Bağlanılamadı. Aynı Wi-Fi'da mısınız? PC kurduysa Windows'un sorduğu izne evet denmeli");
            return;
        }
        try { bagla(k, n, false); } catch (IOException e) { kapa(k); }
    }

    /** Ağdaki bütün adreslere sorar: yayın iletisini kesen modemlerde de bulur. */
    void bul() {
        final DatagramSocket U;
        try { U = new DatagramSocket(); U.setBroadcast(true); } catch (IOException e) { cikis.gel("arandi", ""); return; }
        synchronized (this) { if (ara != null) ara.close(); ara = U; }
        is(new Runnable() { public void run() {
            byte[] y = b(IM + "?");
            for (int t = 0; t < 2; t++) {
                Set<String> H = new LinkedHashSet<String>(Arrays.asList("255.255.255.255", "127.0.0.1"));
                for (InetAddress a : adres()) {
                    if (!a.isSiteLocalAddress()) continue;
                    String h = a.getHostAddress(); h = h.substring(0, h.lastIndexOf('.') + 1);
                    for (int i = 1; i < 255; i++) H.add(h + i);
                }
                int i = 0;
                for (String h : H) {
                    if (U.isClosed()) return;
                    try { U.send(new DatagramPacket(y, y.length, InetAddress.getByName(h), KAPI)); } catch (IOException e) { }
                    if (++i % 16 == 0) try { Thread.sleep(4); } catch (InterruptedException e) { return; }
                }
                try { Thread.sleep(700); } catch (InterruptedException e) { return; }
            }
        } });
        long son = System.currentTimeMillis() + 2500, k;
        byte[] q = new byte[512];
        Set<String> G = new HashSet<String>();
        while (!U.isClosed() && (k = son - System.currentTimeMillis()) > 0) try {
            U.setSoTimeout((int) k);
            DatagramPacket p = new DatagramPacket(q, q.length);
            U.receive(p);
            String m = s(q, p.getLength()), h = p.getAddress().getHostAddress();
            if (m.startsWith(IM + "!") && yerel(p.getAddress()) && G.add(h)) cikis.gel("bulundu", h + "|" + m.substring(IM.length() + 1));
        } catch (IOException e) { }
        U.close();
        cikis.gel("arandi", "");
    }
}
