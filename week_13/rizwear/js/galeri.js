// js/galeri.js — render katalog RIZWEAR + empat state antarmuka
import { ambilJSON } from "./api.js";
import { formatRupiah, el } from "./utils.js";

const grid = document.querySelector("#grid-produk");
const statusBox = document.querySelector("#status-galeri");
const namaTerpilih = document.querySelector("#nama-terpilih");

const KELAS_STATUS = {
  loading: "status status--loading",
  empty: "status status--empty",
  success: "status status--success",
  error: "status status--error",
};

function aturStatus(pesan, state) {
  statusBox.className = KELAS_STATUS[state] ?? "status";
  statusBox.textContent = pesan;
  statusBox.dataset.state = state;
}

function kartuProduk(produk) {
  const kartu = el("article", "kartu");

  const gambar = el("img", "kartu__gambar");
  gambar.src = produk.gambar;
  gambar.alt = `Foto produk ${produk.nama}`;
  gambar.width = 320;
  gambar.height = 320;
  gambar.addEventListener("click", () => {
    namaTerpilih.textContent = `Produk dipilih: ${produk.nama}`;
    document
      .querySelectorAll(".kartu--aktif")
      .forEach((lain) => lain.classList.remove("kartu--aktif"));
    kartu.classList.add("kartu--aktif");
  });

  kartu.addEventListener("mouseenter", () => kartu.classList.add("kartu--sorot"));
  kartu.addEventListener("mouseleave", () => kartu.classList.remove("kartu--sorot"));

  kartu.append(
    gambar,
    el("h3", "kartu__judul", produk.nama),
    el("p", "kartu__kategori", produk.kategori),
    el("p", "kartu__harga", formatRupiah(produk.harga))
  );

  return kartu;
}

export async function muatGaleri(url = "data/produk.json") {
  aturStatus("Memuat produk…", "loading");
  statusBox.setAttribute("aria-busy", "true");
  grid.replaceChildren();

  try {
    const data = await ambilJSON(url);

    if (!Array.isArray(data) || data.length === 0) {
      aturStatus("Belum ada produk untuk ditampilkan.", "empty");
      return;
    }

    grid.replaceChildren(...data.map(kartuProduk));
    aturStatus(`${data.length} produk berhasil dimuat.`, "success");
  } catch (galat) {
    aturStatus(
      `Gagal memuat data: ${galat.message}. Periksa koneksi lalu coba lagi.`,
      "error"
    );
  } finally {
    statusBox.setAttribute("aria-busy", "false");
  }
}
