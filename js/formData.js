// Ambil elemen yang dibutuhkan
const form = document.getElementById("formData");
const pesanSukses = document.getElementById("pesanSukses");
const pratinjauData = document.getElementById("pratinjauData");
const isiPratinjau = document.getElementById("isiPratinjau");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // Mencegah form reload

    // Ambil nilai input
    const nama = document.getElementById("inputNama");
    const email = document.getElementById("inputEmail");
    const hp = document.getElementById("inputHp");
    const jurusan = document.getElementById("inputJurusan");
    const alamat = document.getElementById("inputAlamat");

    let valid = true;

    // Reset validasi
    nama.classList.remove("is-invalid");
    email.classList.remove("is-invalid");
    jurusan.classList.remove("is-invalid");

    // Validasi nama
    if (nama.value.trim() === "") {
        nama.classList.add("is-invalid");
        valid = false;
    }

    // Validasi email
    if (
        email.value.trim() === "" ||
        !email.value.includes("@")
    ) {
        email.classList.add("is-invalid");
        valid = false;
    }

    // Validasi jurusan
    if (jurusan.value === "") {
        jurusan.classList.add("is-invalid");
        valid = false;
    }

    // Jika tidak valid, hentikan
    if (!valid) {
        pesanSukses.classList.add("d-none");
        return;
    }

    // Tampilkan pesan sukses
    pesanSukses.classList.remove("d-none");

    // Tampilkan kartu pratinjau
    pratinjauData.classList.remove("d-none");

    // Isi data pratinjau
    isiPratinjau.innerHTML = `
        <p><strong>Nama:</strong> ${nama.value}</p>
        <p><strong>Email:</strong> ${email.value}</p>
        <p><strong>No. HP:</strong> ${hp.value || "-"}</p>
        <p><strong>Jurusan:</strong> ${jurusan.options[jurusan.selectedIndex].text}</p>
        <p><strong>Alamat:</strong> ${alamat.value || "-"}</p>
    `;
});

// Saat tombol reset ditekan
form.addEventListener("reset", function () {
    pesanSukses.classList.add("d-none");
    pratinjauData.classList.add("d-none");

    document.querySelectorAll(".is-invalid").forEach(function (item) {
        item.classList.remove("is-invalid");
    });
});