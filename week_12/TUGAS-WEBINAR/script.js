document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formKontak");
    const errorSummary = document.getElementById("errorSummary");
    const pesanSukses = document.getElementById("pesanSukses");
    const STORAGE_KEY = "formKontakDraft";

    const nama = document.getElementById("nama");
    const email = document.getElementById("email");
    const kategori = document.getElementById("kategori");
    const pesan = document.getElementById("pesan");
    const setuju = document.getElementById("setuju");

    let sudahCobaSubmit = false;

    // Setiap aturan mengembalikan pesan error ("" jika valid)
    const aturan = [
        { el: nama, errorId: "errorNama", events: ["input", "blur"], cek: function () {
            const v = nama.value.trim();
            if (!v) return "Nama wajib diisi.";
            if (v.length < 3) return "Nama minimal 3 karakter.";
            return "";
        }},
        { el: email, errorId: "errorEmail", events: ["input", "blur"], cek: function () {
            const v = email.value.trim();
            if (!v) return "Email wajib diisi.";
            if (v.toLowerCase().includes("@yahoo.com")) return "Domain yahoo.com tidak diperbolehkan.";
            if (!/^[^ ]+@gmail\.com$/i.test(v)) return "Format email tidak valid (hanya @gmail.com).";
            return "";
        }},
        { el: kategori, errorId: "errorKategori", events: ["change", "blur"], cek: function () {
            return kategori.value === "" ? "Pilih salah satu kategori." : "";
        }},
        { el: pesan, errorId: "errorPesan", events: ["input", "blur"], cek: function () {
            const v = pesan.value.trim();
            if (!v) return "Pesan wajib diisi.";
            if (v.length < 10) return "Pesan minimal 10 karakter.";
            return "";
        }},
        { el: setuju, errorId: "errorSetuju", events: ["change"], cek: function () {
            return setuju.checked ? "" : "Anda harus menyetujui syarat dan ketentuan.";
        }}
    ];

    function tampilkanError(item, teks) {
        document.getElementById(item.errorId).textContent = teks;
        if (item.el.type !== "checkbox") item.el.classList.toggle("invalid", teks !== "");
    }

    function validasi(item) {
        const teks = item.cek();
        tampilkanError(item, teks);
        return teks;
    }

    // Error summary: pesan bisa diklik -> fokus ke field
    function renderSummary() {
        const daftar = [];
        aturan.forEach(function (item) {
            const teks = item.cek();
            if (teks) daftar.push({ id: item.el.id, pesan: teks });
        });

        errorSummary.innerHTML = "";
        if (daftar.length === 0) {
            errorSummary.hidden = true;
            return daftar;
        }
        const judul = document.createElement("strong");
        judul.textContent = "Ada kesalahan pada form:";
        const ul = document.createElement("ul");
        daftar.forEach(function (d) {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = "#" + d.id;
            a.textContent = d.pesan;
            a.addEventListener("click", function (e) {
                e.preventDefault();
                document.getElementById(d.id).focus();
            });
            li.appendChild(a);
            ul.appendChild(li);
        });
        errorSummary.appendChild(judul);
        errorSummary.appendChild(ul);
        errorSummary.hidden = false;
        return daftar;
    }

    // ---- localStorage + JSON ----
    function simpanDraft() {
        const draft = {
            nama: nama.value,
            email: email.value,
            kategori: kategori.value,
            pesan: pesan.value,
            setuju: setuju.checked,
            waktuSimpan: new Date().toISOString()
        };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(draft)); } catch (e) { console.error(e); }
    }

    function muatDraft() {
        let simpanan = null;
        try { simpanan = localStorage.getItem(STORAGE_KEY); } catch (e) { return; }
        if (!simpanan) return;
        try {
            const data = JSON.parse(simpanan);
            nama.value = data.nama || "";
            email.value = data.email || "";
            kategori.value = data.kategori || "";
            pesan.value = data.pesan || "";
            setuju.checked = data.setuju === true;
            console.log("Draft dipulihkan, terakhir disimpan:", data.waktuSimpan);
        } catch (e) {
            console.error("Draft rusak:", e);
            localStorage.removeItem(STORAGE_KEY);
        }
    }

    // ---- Validasi real-time + simpan draft otomatis ----
    aturan.forEach(function (item) {
        item.events.forEach(function (ev) {
            item.el.addEventListener(ev, function () {
                validasi(item);
                if (sudahCobaSubmit) renderSummary();
            });
        });
        const eventDraft = (item.el.type === "checkbox" || item.el.tagName === "SELECT") ? "change" : "input";
        item.el.addEventListener(eventDraft, simpanDraft);
    });

    // ---- Submit ----
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        sudahCobaSubmit = true;
        pesanSukses.hidden = true;

        aturan.forEach(validasi);
        const daftarError = renderSummary();

        if (daftarError.length > 0) {
            document.getElementById(daftarError[0].id).focus();
            return;
        }

        pesanSukses.textContent = "Pesan berhasil dikirim! Terima kasih telah menghubungi kami.";
        pesanSukses.hidden = false;

        form.reset();
        localStorage.removeItem(STORAGE_KEY);
        aturan.forEach(function (item) { tampilkanError(item, ""); });
        sudahCobaSubmit = false;
    });

    muatDraft();
});
