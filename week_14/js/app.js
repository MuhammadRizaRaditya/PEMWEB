// js/app.js — titik masuk integrasi (tanpa variabel global)
import { ambilJSON } from "./api.js";
import {
  aturStatus, bersihkanGrid, kartuProduk, sembunyikanDaftarStatik,
} from "./ui.js";

const status = document.querySelector("#status-galeri");
const detail = document.querySelector("#detail-produk");
const grid = document.querySelector("#grid-produk");
const template = document.querySelector("#tpl-kartu");
const daftarStatik = document.querySelector("#daftar-statik");

function tampilkanDetail(produk) {
  detail.textContent = `${produk.nama} — Rp${produk.harga.toLocaleString("id-ID")}`;
  detail.dataset.state = "pilih";
}

export async function muatGaleri(url = "data/produk.json") {
  aturStatus(status, "Memuat produk…", "loading");
  grid.setAttribute("aria-busy", "true");

  try {
    const data = await ambilJSON(url);
    bersihkanGrid(grid);

    if (!Array.isArray(data) || data.length === 0) {
      aturStatus(status, "Belum ada produk untuk ditampilkan.", "empty");
      daftarStatik.classList.remove("d-none");
      return;
    }

    sembunyikanDaftarStatik(daftarStatik);
    const frag = document.createDocumentFragment();
    data.forEach((produk) => frag.appendChild(kartuProduk(produk, template, tampilkanDetail)));
    grid.appendChild(frag);
    aturStatus(status, `${data.length} produk berhasil dimuat.`, "success");
  } catch (galat) {
    bersihkanGrid(grid);
    daftarStatik.classList.remove("d-none");
    aturStatus(status, `Gagal memuat data: ${galat.message}. Periksa koneksi lalu coba lagi.`, "error");
  } finally {
    grid.removeAttribute("aria-busy");
  }
}

// Uji state lewat URL: index.html?uji=kosong  atau  index.html?uji=error
const BERKAS_UJI = { kosong: "data/produk-kosong.json", error: "data/tidak-ada.json" };
const uji = new URLSearchParams(location.search).get("uji");

// Muat awal saat halaman siap (undefined memakai nilai default)
muatGaleri(BERKAS_UJI[uji]);
