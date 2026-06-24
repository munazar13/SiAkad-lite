// =========================================
// DATA MATA KULIAH
// =========================================

var daftarMatkul = [

    {
        kode: 'IF201',
        nama: 'Pemrograman Web',
        sks: 3,
        status: 'proses',
        dosen: 'Dr. Ahmad Fauzi, M.Kom',
        hari: 'Senin',
        jam: '08.00 - 10.30'
    },
    {
        kode: 'IF202',
        nama: 'Basis Data',
        sks: 3,
        status: 'proses',
        dosen: 'Ir. Siti Rahayu, M.T',
        hari: 'Selasa',
        jam: '10.00 - 12.30'
    },
    {
        kode: 'IF101',
        nama: 'Algoritma & Pemrograman',
        sks: 4,
        status: 'lulus',
        dosen: 'Budi Santoso, S.Kom, M.Cs',
        hari: '-',
        Dosen : 'Ridwan, S.ST, M.T',
        jam: '-'
    },
    {
        kode: 'IF102',
        nama: 'Matematika Diskrit',
        sks: 3,
        status: 'lulus',
        dosen: 'Prof. Dewi Kartika, Ph.D',
        hari: 'Minggu',
        jam: '10.00 - 12.0'
    },
    {
        kode: 'IF203',
        nama: 'Struktur Data',
        sks: 3,
        status: 'proses',
        dosen: 'Dr. Andi Wijaya, M.Kom',
        hari: 'Senin',
        jam: '13.00 - 15.30'
    },
    {
        kode: 'IF204',
        nama: 'Jaringan Komputer',
        sks: 4,
        status: 'proses',
        dosen: 'Ir. Rina Putri, M.T',
        hari: 'Rabu',
        jam: '08.00 - 11.20'
    }

];

// =========================================
// MENAMPILKAN TABEL
// =========================================

function tampilkanTabel(data) {

    var tabel = document.getElementById('tabelMatkul');

    tabel.innerHTML = '';

    data.forEach(function(mk) {

        tabel.innerHTML += `
            <tr>
                <td>${mk.kode}</td>
                <td>${mk.nama}</td>
                <td>${mk.sks}</td>
                <td>${mk.status}</td>
                <td>${mk.dosen}</td>
                <td>${mk.hari}</td>
                <td>${mk.jam}</td>
                <td>
                    <button class="btn btn-sm btn-info">
                        Detail
                    </button>
                </td>
            </tr>
        `;

    });

}

// =========================================
// TAMPILKAN DATA AWAL
// =========================================

tampilkanTabel(daftarMatkul);

// =========================================
// FITUR PENCARIAN
// =========================================

var inputCari = document.getElementById('cariMatkul');

inputCari.addEventListener('input', function() {

    var keyword = this.value.toLowerCase();

    var hasil = daftarMatkul.filter(function(mk) {

        return mk.nama.toLowerCase().includes(keyword);

    });

    tampilkanTabel(hasil);

});

// =========================================
// FITUR FILTER
// =========================================

// Ambil semua tombol filter
var tombolFilter = document.querySelectorAll('[data-filter]');

// Loop setiap tombol
tombolFilter.forEach(function(tombol) {

    tombol.addEventListener('click', function() {

        // Ambil nilai filter
        var filter = this.dataset.filter;

        // Jika memilih semua
        if (filter === 'semua') {

            tampilkanTabel(daftarMatkul);

        } else {

            // Filter data sesuai status
            var hasil = daftarMatkul.filter(function(mk) {

                return mk.status === filter;

            });

            tampilkanTabel(hasil);

        }

        // =========================================
        // UBAH WARNA TOMBOL AKTIF
        // =========================================

        tombolFilter.forEach(function(btn) {

            btn.classList.remove(
                'btn-primary',
                'btn-success',
                'btn-warning'
            );

            btn.classList.add('btn-outline-secondary');

        });

        if (filter === 'semua') {

            this.classList.remove('btn-outline-secondary');
            this.classList.add('btn-primary');

        } else if (filter === 'lulus') {

            this.classList.remove('btn-outline-secondary');
            this.classList.add('btn-success', 'text-dark');

        } else {

            this.classList.remove('btn-outline-secondary');
            this.classList.add('btn-warning', 'text-dark');

        }

    });

});