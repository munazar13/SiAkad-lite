// ===== JAVASCRIPT UNTUK HALAMAN LOGIN =====

// =========================================
// LANGKAH 1 : AMBIL ELEMEN FORM DARI HTML
// =========================================

// ===== JAVASCRIPT UNTUK HALAMAN LOGIN =====

// =========================================
// LANGKAH 1 : AMBIL ELEMEN FORM DARI HTML
// =========================================

var formLogin = document.getElementById('formLogin');
// document.getElementById() digunakan untuk mencari elemen berdasarkan ID
// Jika elemen ditemukan maka akan disimpan ke variabel formLogin
// Jika tidak ditemukan maka nilainya adalah null

// =========================================
// LANGKAH 2 : SIAPKAN DATA LOGIN YANG BENAR
// =========================================

// Simulasi data akun
// Dalam aplikasi nyata biasanya berasal dari database

var nimBenar = '2024001';
// NIM yang dianggap valid

var passwordBenar = 'rahasia123';
// Password yang dianggap valid

// =========================================
// LANGKAH 3 : CEK APAKAH FORM ADA
// =========================================

// Kode login hanya dijalankan jika form ditemukan
// Ini mencegah error saat script dipakai di dashboard.html

if (formLogin) {

    // =========================================
    // LANGKAH 4 : TAMBAHKAN EVENT SUBMIT
    // =========================================

    formLogin.addEventListener('submit', function(event) {

        // =========================================
        // LANGKAH 5 : CEGAH RELOAD HALAMAN
        // =========================================

        event.preventDefault();
        // Secara default form akan me-refresh halaman
        // preventDefault() menghentikan perilaku tersebut

        // =========================================
        // LANGKAH 6 : AMBIL NILAI INPUT
        // =========================================

        var nim = document.getElementById('inputNim').value.trim();
        // Mengambil isi input NIM

        var password = document.getElementById('inputPassword').value.trim();
        // Mengambil isi input Password

        // =========================================
        // LANGKAH 7 : AMBIL ELEMEN PESAN ERROR
        // =========================================

        var pesanError = document.getElementById('pesanError');

        // =========================================
        // LANGKAH 8 : SEMBUNYIKAN ERROR TERLEBIH DAHULU
        // =========================================

        pesanError.classList.add('d-none');

        // =========================================
        // LANGKAH 9 : VALIDASI INPUT KOSONG
        // =========================================

        if (nim === '' || password === '') {

            pesanError.textContent = 'Semua field wajib diisi!';
            pesanError.classList.remove('d-none');

            return;
        }

        // =========================================
        // LANGKAH 10 : VALIDASI NIM HANYA ANGKA
        // =========================================

        if (!/^\d+$/.test(nim)) {

            pesanError.textContent = 'NIM hanya boleh berisi angka!';
            pesanError.classList.remove('d-none');

            return;
        }

        // =========================================
        // LANGKAH 11 : CEK DATA LOGIN
        // =========================================

        if (nim === nimBenar && password === passwordBenar) {

            // Login berhasil

            alert('Login berhasil!');

            // Pindah ke halaman dashboard

            window.location.href = 'dashboard.html';

        } else {

            // Login gagal

            pesanError.textContent = 'NIM atau password salah!';
            pesanError.classList.remove('d-none');

        }

    });

}

// =========================================
// AKHIR SCRIPT LOGIN
// =========================================

// =========================================
// TANTANGAN 1 : ANIMASI ANGKA DASHBOARD
// =========================================

// Fungsi untuk membuat angka bertambah otomatis
function animasiAngka(idElemen, target, satuan = '') {

    // Mengambil elemen berdasarkan ID
    var elemen = document.getElementById(idElemen);

    // Jika elemen tidak ditemukan
    if (!elemen) {
        return;
    }

    // Nilai awal dimulai dari 0
    var angka = 0;

    // Menentukan besar kenaikan
    var kenaikan = target / 50;

    // Menjalankan animasi setiap 30 milidetik
    var interval = setInterval(function () {

        // Menambah nilai
        angka += kenaikan;

        // Jika sudah mencapai target
        if (angka >= target) {

            angka = target;

            // Menghentikan animasi
            clearInterval(interval);
        }

        // Menampilkan angka ke halaman
        elemen.textContent =
            Math.floor(angka) + satuan;

    }, 30);

}

// =========================================
// ANIMASI KHUSUS UNTUK IPK (DESIMAL)
// =========================================

function animasiIpk(idElemen, target) {

    var elemen = document.getElementById(idElemen);

    if (!elemen) {
        return;
    }

    var angka = 0;

    var interval = setInterval(function () {

        angka += 0.05;

        if (angka >= target) {

            angka = target;

            clearInterval(interval);
        }

        elemen.textContent = angka.toFixed(2);

    }, 30);

}

// =========================================
// MENJALANKAN ANIMASI SAAT HALAMAN DIMUAT
// =========================================

window.addEventListener('load', function () {

    animasiAngka('totalSks', 20);

    animasiAngka('persenHadir', 85, '%');

    animasiIpk('nilaiIpk', 3.75)

});