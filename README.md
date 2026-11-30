# RIZWEAR: Praktikum Minggu 13 (ES6, Modular JS, Fetch)

Toko online celana jeans dengan tiga varian warna (Bio Blitz, Retro Gelap, Bio Stone).
Praktikum Pemrograman Web I (INF2511), Sub-CPMK06.1.2.

Semua berkas JavaScript memakai **ES Modules**, sehingga halaman **wajib** dijalankan
lewat server lokal. Membuka `index.html` lewat `file://` akan gagal karena diblokir CORS.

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
├── js/
│   ├── utils.js          formatRupiah(), formatPesan(), el()
│   ├── api.js            ambilJSON(): fetch + cek respons.ok + cek tipe JSON
│   ├── galeri.js         render kartu + empat state antarmuka
│   ├── form.js           validasi form kontak
│   ├── newsletter.js     interaksi checkbox buletin
│   └── app.js            titik masuk: tombol dan pemuatan awal
├── data/
│   ├── produk.json       3 produk celana jeans
│   └── produk-kosong.json  [] untuk menguji state empty
├── img/                  3 foto produk + 4 foto detail (.jpg)
└── screenshots/          16 gambar bukti pengujian
```

## Skenario uji empat state

| State | Cara memicu | Yang terlihat |
|---|---|---|
| loading | klik **Muat ulang** (DevTools → Network → throttling **3G**) | "Memuat produk…" tanpa kartu |
| success | pemuatan normal | 3 kartu dan "3 produk berhasil dimuat." |
| empty | klik **Uji data kosong** | "Belum ada produk untuk ditampilkan." tanpa kartu |
| error | klik **Uji error 404** | "Gagal memuat data: HTTP 404 File not found…" |

### 1. Loading
<img src="screenshots/01-state-loading.png" alt="State loading: status biru "Memuat produk…" tanpa kartu" width="800">

### 2. Success
<img src="screenshots/02-state-success.png" alt="State success: 3 produk berhasil dimuat" width="800">

### 3. Empty
<img src="screenshots/03-state-empty.png" alt="State empty: belum ada produk untuk ditampilkan" width="800">

### 4. Error
<img src="screenshots/04-state-error.png" alt="State error: HTTP 404 File not found" width="800">

## Fitur ES6 yang dipakai

Klik angka pada kolom **Baris** untuk membuka barisnya di kode.

| Fitur | Berkas | Baris | Contoh |
|---|---|---|---|
| const / let | [galeri.js](js/galeri.js) | [5](js/galeri.js#L5) | `const grid = document.querySelector(...)` |
| Arrow function | [app.js](js/app.js) | [8](js/app.js#L8) | `() => muatGaleri()` |
| Template literal | [galeri.js](js/galeri.js) | [27](js/galeri.js#L27) | `` `Foto produk ${produk.nama}` `` |
| Destructuring | [utils.js](js/utils.js) | [6](js/utils.js#L6) | `formatPesan({ nama, kategori, pesan })` |
| Spread (objek) | [api.js](js/api.js) | [3](js/api.js#L3) | `{ cache: "no-store", ...opsi }` |
| Spread (array) | [galeri.js](js/galeri.js) | [64](js/galeri.js#L64) | `grid.replaceChildren(...data.map(kartuProduk))` |
| Default parameter | [galeri.js](js/galeri.js) | [51](js/galeri.js#L51) | `muatGaleri(url = "data/produk.json")` |
| async / await | [api.js](js/api.js) | [3](js/api.js#L3) | `const respons = await fetch(url, ...)` |
| try / catch / finally | [galeri.js](js/galeri.js) | [56](js/galeri.js#L56) | `try { ... } catch (galat) { ... } finally { ... }` |
| Nullish coalescing | [galeri.js](js/galeri.js) | [17](js/galeri.js#L17) | `KELAS_STATUS[state] ?? "status"` |
| Modul export / import | [galeri.js](js/galeri.js) | [2](js/galeri.js#L2) | `import { ambilJSON } from "./api.js";` |

## Bukti praktikum

### Console dan Network

Status error di halaman dan catatan `GET .../data/tidak-ada.json 404 (File not found)` di Console, yang berasal dari `api.js`:

<img src="screenshots/05-console-error-404.png" alt="Console mencatat GET tidak-ada.json 404" width="800">

Console tanpa error merah saat halaman dimuat normal:

<img src="screenshots/06-console-normal.png" alt="Console tanpa error" width="800">

Permintaan `produk.json` berstatus 200 dengan `Content-Type: application/json`:

<img src="screenshots/07-network-produk-json.png" alt="Tab Network: produk.json 200 OK application/json" width="800">

### Form kontak dan buletin

Form kosong dikirim, menampilkan empat pesan galat:

<img src="screenshots/08-form-kosong.png" alt="Form kosong menampilkan pesan galat" width="720">

Form terisi, lalu hasilnya setelah dikirim:

<img src="screenshots/09-form-terisi.png" alt="Form terisi lengkap" width="720">

<img src="screenshots/10-form-terkirim.png" alt="Pesan berhasil dikirim" width="720">

Checkbox buletin dicentang:

<img src="screenshots/11-buletin.png" alt="Checkbox buletin dicentang" width="720">

### Interaksi galeri

Klik gambar menampilkan nama produk (tanpa `alert()`) dan kartu berbingkai oranye:

<img src="screenshots/12-klik-gambar.png" alt="Klik gambar produk" width="800">

Efek hover dengan `classList` (`mouseenter` dan `mouseleave`):

<img src="screenshots/13-hover-kartu.png" alt="Hover kartu produk" width="800">

### Aksesibilitas

Elemen status memakai `role="status"`, `aria-live="polite"`, dan `aria-busy`:

<img src="screenshots/14-atribut-aria.png" alt="Atribut ARIA pada status galeri" width="800">

Fokus keyboard terlihat jelas pada tombol:

<img src="screenshots/15-fokus-keyboard.png" alt="Fokus keyboard pada tombol" width="800">

### Struktur proyek

<img src="screenshots/16-struktur-folder.png" alt="Struktur folder di VS Code" width="800">
