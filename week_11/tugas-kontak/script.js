document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formKontak");
  const nama = document.getElementById("nama");
  const email = document.getElementById("email");
  const hp = document.getElementById("hp");
  const pesan = document.getElementById("pesan");
  const clearBtn = document.getElementById("clearBtn");
  const errorMsg = document.getElementById("errorMsg");

  // Menampilkan pesan di halaman: tipe "error" atau "sukses"
  function tampilkanPesan(teks, tipe) {
    errorMsg.textContent = teks;
    errorMsg.className = "pesan " + tipe;
  }

  function hapusPesan() {
    errorMsg.textContent = "";
    errorMsg.className = "pesan";
    hp.classList.remove("salah");
  }

  // Nomor HP: buang karakter selain angka saat mengetik
  hp.addEventListener("input", function () {
    hp.value = hp.value.replace(/\D/g, "");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // mencegah reload halaman
    hp.classList.remove("salah");

    if (
      nama.value.trim() === "" ||
      email.value.trim() === "" ||
      hp.value.trim() === "" ||
      pesan.value.trim() === ""
    ) {
      tampilkanPesan("Semua field harus diisi.", "error");
    } else if (!/^[0-9]+$/.test(hp.value)) {
      hp.classList.add("salah");
      tampilkanPesan("Nomor HP hanya boleh berisi angka.", "error");
    } else {
      tampilkanPesan("Pesan berhasil dikirim! Terima kasih, " + nama.value.trim() + ".", "sukses");
      form.reset();
    }
  });

  // Tombol Clear Data: kosongkan semua inputan
  clearBtn.addEventListener("click", function () {
    form.reset();
    hapusPesan();
    nama.focus();
  });
});