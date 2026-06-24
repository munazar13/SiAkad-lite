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

// =========================================
// KONFIRMASI SEBELUM KELUAR
// =========================================

// Ambil tombol keluar
var btnKeluar = document.getElementById('btnKeluar');

// Jalankan jika tombol ditemukan
if (btnKeluar) {

    // Tambahkan event klik
    btnKeluar.addEventListener('click', function(event) {

        // Tampilkan kotak konfirmasi
        var yakin = confirm('Apakah Anda yakin ingin keluar?');

        // Jika memilih Cancel
        if (!yakin) {

            // Batalkan perpindahan halaman
            event.preventDefault();

        }

    });

}

// =========================================
// MENENTUKAN STATUS BERDASARKAN JAM
// =========================================

function tentukanStatus(jamKuliah) {

    var pecah = jamKuliah.split(' - ');

    var jamMulai = pecah[0];
    var jamSelesai = pecah[1];

    var sekarang = new Date();

    var mulai =
        parseInt(jamMulai.split('.')[0]) * 60 +
        parseInt(jamMulai.split('.')[1]);

    var selesai =
        parseInt(jamSelesai.split('.')[0]) * 60 +
        parseInt(jamSelesai.split('.')[1]);

    var waktuSekarang =
        sekarang.getHours() * 60 +
        sekarang.getMinutes();

    if (waktuSekarang < mulai) {

        return {
            teks: 'Belum Mulai',
            warna: 'warning'
        };

    } else if (waktuSekarang <= selesai) {

        return {
            teks: 'Sedang Berlangsung',
            warna: 'success'
        };

    } else {

        return {
            teks: 'Selesai',
            warna: 'secondary'
        };

    }

}

// =========================================
// MENAMPILKAN JADWAL HARI INI
// =========================================

function tampilkanJadwalHariIni() {

    var isiTabel = document.getElementById('isiTabel');

    if (!isiTabel) {
        return;
    }

    isiTabel.innerHTML = '';

    var daftarHari = [
        'Minggu',
        'Senin',
        'Selasa',
        'Rabu',
        'Kamis',
        'Jumat',
        'Sabtu'
    ];

    var hariIni = daftarHari[new Date().getDay()];

    var jadwalHariIni = daftarMatkul.filter(function(mk) {

        return mk.hari === hariIni;

    });

    if (jadwalHariIni.length === 0) {

        isiTabel.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">
                    Tidak ada jadwal kuliah hari ini
                </td>
            </tr>
        `;

        return;
    }

    jadwalHariIni.forEach(function(mk, index) {

        var status = tentukanStatus(mk.jam);

        isiTabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${mk.nama}</td>
                <td>${mk.jam}</td>
                <td>-</td>
                <td>
                    <span class="badge bg-${status.warna}">
                        ${status.teks}
                    </span>
                </td>
            </tr>
        `;

    });

}

// Jalankan saat halaman dashboard dibuka
tampilkanJadwalHariIni();