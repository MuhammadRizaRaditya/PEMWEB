# RIZWEAR: Praktikum Minggu 14 (Integrasi Komponen, Bootstrap 5, jQuery Legacy)

Toko online celana jeans dengan tiga varian warna (Bio Blitz, Retro Gelap, Bio Stone).
Praktikum Pemrograman Web I (INF2511), Sub-CPMK10.1.1.

Bootstrap 5.3.3 dan jQuery 3.7.1 disimpan di `vendor/`, sehingga praktikum berjalan tanpa internet.

## Menjalankan

```bash
cd rizwear-minggu14
python3 -m http.server 8014
# halaman utama:  http://localhost:8014
# halaman jQuery: http://localhost:8014/jquery-legacy.html
```

## Struktur

```
rizwear-minggu14/
├── index.html          struktur + <template> + daftar statik
├── jquery-legacy.html  halaman perbandingan jQuery
├── css/style.css       identitas visual RIZWEAR
├── js/
│   ├── api.js          ambilJSON(): Fetch + cek respons
│   ├── ui.js           render kartu + aturStatus()
│   ├── app.js          titik masuk modul ES6
│   └── jquery-legacy.js  gaya lama, bukan modul
├── data/               produk.json (3 produk), produk-kosong.json ([])
├── img/                3 foto produk + 1 foto hero
└── vendor/             bootstrap.min.css, bootstrap.bundle.min.js, jquery-3.7.1.min.js
```

## Skenario uji

Halaman tidak punya tombol uji. Setiap state dipicu lewat URL (alamat bisa disesuaikan dengan server Anda):

| State | Cara memicu | Yang terlihat | Atribut |
|---|---|---|---|
| loading | muat ulang halaman dengan throttling 3G | "Memuat produk…" | `data-state="loading"` |
| success | `index.html` | 3 kartu dan "3 produk berhasil dimuat." | `data-state="success"` |
| empty | `index.html?uji=kosong` | "Belum ada produk…", daftar statik muncul kembali | `data-state="empty"` |
| error | `index.html?uji=error` | alert merah "Gagal memuat data: HTTP 404 …" | `data-state="error"`, `aria-live="assertive"` |
| tanpa JS | DevTools → Disable JavaScript | dua item di `#daftar-statik` tetap terbaca | - |
