# RIZWEAR — Praktikum Minggu 13 (ES6, Modular JS, Fetch)

Toko online celana jeans dengan 3 varian warna (Bio Blitz, Retro Gelap, Bio Stone). Semua berkas JavaScript memakai **ES Modules**,
sehingga halaman **wajib** dijalankan lewat server lokal (bukan `file://`).

## Menjalankan

```bash
cd rizwear
python3 -m http.server 8013
# buka http://localhost:8013
```

Alternatif: ekstensi **Live Server** di VS Code.

## Struktur

```
rizwear/
├── index.html
├── css/style.css
├── js/   utils.js · api.js · galeri.js · form.js · newsletter.js · app.js
├── data/ produk.json (3 produk) · produk-kosong.json ([])
└── img/  3 foto produk + 4 foto detail (.jpg)
```

## Skenario uji empat state

| State | Cara memicu | Yang harus terlihat |
|---|---|---|
| loading | klik **Muat ulang** (Network → Slow 3G) | "Memuat produk…" |
| success | pemuatan normal | 3 kartu + "3 produk berhasil dimuat." |
| empty | klik **Uji data kosong** | "Belum ada produk untuk ditampilkan." |
| error | klik **Uji error 404** | "Gagal memuat data: HTTP 404 …" |

## Fitur ES6 yang dipakai (isi nomor baris setelah dicek di editor)

| Fitur | Berkas | Baris | Contoh |
|---|---|---|---|
| const / let | galeri.js | _isi_ | `const grid = ...` |
| Arrow function | app.js | _isi_ | `() => muatGaleri()` |
| Template literal | galeri.js | _isi_ | `` `Foto produk ${produk.nama}` `` |
| Destructuring | utils.js | _isi_ | `formatPesan({ nama, kategori, pesan })` |
| Spread | api.js | _isi_ | `{ cache: "no-store", ...opsi }` |
| Default parameter | galeri.js | _isi_ | `url = "data/produk.json"` |
| async / await | api.js | _isi_ | `await fetch(...)` |

## Bukti praktikum
1. Screenshot empat state.
2. Cuplikan Console `GET .../data/tidak-ada.json 404 (Not Found)`.
3. Tautan repository dan riwayat commit.
