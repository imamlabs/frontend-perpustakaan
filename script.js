document.addEventListener('DOMContentLoaded', function () {
    // Logika Sidebar Toggle & Overlay
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const overlay = document.querySelector('.sidebar-overlay');
    const toggleSidebar = () => document.body.classList.toggle('sidebar-toggled');
    if (sidebarToggle) sidebarToggle.addEventListener('click', toggleSidebar);
    if (overlay) overlay.addEventListener('click', toggleSidebar);

    // ===============================================
    // FUNGSI UNTUK HALAMAN DASHBOARD (index.html)
    // ===============================================
    const trenPeminjamanCanvas = document.getElementById('trenPeminjamanChart');
    if (trenPeminjamanCanvas) {
        Chart.defaults.font.family = "'Poppins', sans-serif";
        // Grafik Tren Peminjaman
        new Chart(trenPeminjamanCanvas, {
            type: 'line',
            data: {
                labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'],
                datasets: [{
                    label: 'Jumlah Peminjaman', data: [12, 19, 15, 25, 22, 30, 28],
                    borderColor: '#0d6efd', backgroundColor: 'rgba(13, 110, 253, 0.1)',
                    fill: true, tension: 0.4
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
        });

        // Grafik Kategori Populer
        const kategoriPopulerCanvas = document.getElementById('kategoriPopulerChart');
        new Chart(kategoriPopulerCanvas, {
            type: 'doughnut',
            data: {
                labels: ['Komputer', 'Fiksi', 'Sains', 'Sejarah'],
                datasets: [{ data: [300, 150, 100, 80], backgroundColor: ['#0d6efd', '#198754', '#ffc107', '#6c757d'] }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
        });
    }

    // ===============================================
    // FUNGSI UNTUK HALAMAN TRANSAKSI TERPADU
    // ===============================================
    if ($('#mainTransaksiTab').length) {
        
        // --- LOGIKA UNTUK TAB RIWAYAT TRANSAKSI ---
        
        // Data dummy untuk riwayat
        const riwayatData = [
            { id: 'PINJAM-001', tanggal: '2025-08-06', anggota: 'Budi Santoso', buku: 'Dasar-Dasar Pemrograman', jenis: 'Peminjaman', status: 'Dipinjam', petugas: 'Admin' },
            { id: 'KEMBALI-001', tanggal: '2025-08-06', anggota: 'Citra Lestari', buku: 'Pengantar Jaringan Komputer', jenis: 'Pengembalian', status: 'Selesai', petugas: 'Admin' },
            { id: 'PINJAM-002', tanggal: '2025-08-05', anggota: 'Donny Kurniawan', buku: 'Struktur Data & Algoritma', jenis: 'Peminjaman', status: 'Dipinjam', petugas: 'Admin' },
            { id: 'PINJAM-003', tanggal: '2025-08-04', anggota: 'Adonia Vincent', buku: 'Manajemen Proyek TI', jenis: 'Peminjaman', status: 'Terlambat', petugas: 'Admin' }
        ];

        // Inisialisasi DataTables
        const riwayatTable = new DataTable('#riwayatTable', {
            data: riwayatData,
            columns: [
                { data: 'id' },
                { data: 'tanggal' },
                { data: 'anggota' },
                { data: 'buku' },
                { data: 'jenis', render: (data) => `<span class="badge ${data === 'Peminjaman' ? 'bg-primary' : 'bg-info'}">${data}</span>` },
                { data: 'status', render: (data) => {
                    let color = 'secondary';
                    if(data === 'Dipinjam') color = 'warning text-dark';
                    if(data === 'Selesai') color = 'success';
                    if(data === 'Terlambat') color = 'danger';
                    return `<span class="badge bg-${color}">${data}</span>`;
                }},
                { data: 'petugas' }
            ]
        });

        // Inisialisasi DateRangePicker
        var start = moment().subtract(29, 'days');
        var end = moment();
        function cb(start, end) {
            $('#daterange-filter-riwayat span').html(start.format('D MMM YYYY') + ' - ' + end.format('D MMM YYYY'));
        }
        $('#daterange-filter-riwayat').daterangepicker({ startDate: start, endDate: end, ranges: { 'Hari Ini': [moment(), moment()], 'Kemarin': [moment().subtract(1, 'days'), moment().subtract(1, 'days')], '7 Hari Terakhir': [moment().subtract(6, 'days'), moment()], '30 Hari Terakhir': [moment().subtract(29, 'days'), moment()], 'Bulan Ini': [moment().startOf('month'), moment().endOf('month')] } }, cb);
        cb(start, end);
        
        // Event listener untuk filter jenis transaksi
        $('#filter-jenis-riwayat').on('change', function(){
            riwayatTable.column(4).search(this.value).draw();
        });
    }
    // ===============================================
    // FUNGSI UNTUK HALAMAN PEMINJAMAN TERLAMBAT
    // ===============================================
    if ($('#tabelTerlambat').length) {
        
        // Data dummy untuk peminjaman yang terlambat
        const dataTerlambat = [
            {
                nama: 'Budi Santoso',
                buku: 'Dasar-Dasar Pemrograman',
                tglKembali: '2025-07-20',
                dendaPerHari: 1000
            },
            {
                nama: 'Citra Lestari',
                buku: 'Pengantar Jaringan Komputer',
                tglKembali: '2025-08-01',
                dendaPerHari: 1000
            },
             {
                nama: 'Donny Kurniawan',
                buku: 'Struktur Data & Algoritma',
                tglKembali: '2025-07-28',
                dendaPerHari: 1000
            }
        ];
        
        // Fungsi untuk menghitung keterlambatan dan denda
        const today = new Date('2025-08-07'); // Simulasi tanggal hari ini
        dataTerlambat.forEach(item => {
            const tglKembali = new Date(item.tglKembali);
            const diffTime = Math.abs(today - tglKembali);
            item.terlambat = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            item.denda = item.terlambat * item.dendaPerHari;
        });

        // Inisialisasi DataTables
        $('#tabelTerlambat').DataTable({
            data: dataTerlambat,
            columns: [
                { data: 'nama' },
                { data: 'buku' },
                { data: 'tglKembali' },
                { data: 'terlambat', className: 'text-danger fw-bold', render: (data) => `${data} Hari` },
                { data: 'denda', render: (data) => `Rp ${new Intl.NumberFormat('id-ID').format(data)}` },
                { 
                    data: null,
                    orderable: false,
                    render: function() {
                        return `
                            <button class="btn btn-sm btn-warning text-white me-2" title="Kirim Notifikasi">
                                <i class="fas fa-bell"></i>
                            </button>
                            <button class="btn btn-sm btn-success" title="Proses Pengembalian">
                                <i class="fas fa-check"></i>
                            </button>
                        `;
                    }
                }
            ],
            order: [[ 3, "desc" ]] // Urutkan berdasarkan kolom "Terlambat" (paling lama)
        });
    }
    



// ===============================================
    // FUNGSI UNTUK HALAMAN MANAJEMEN DENDA (DIPERBAIKI)
    // ===============================================
    if ($('#tabelDenda').length) {
        
        let dataDenda = [
            { id: 1, nama: 'Budi Santoso', buku: 'Dasar-Dasar Pemrograman', terlambat: 18, denda: 18000 },
            { id: 2, nama: 'Citra Lestari', buku: 'Pengantar Jaringan Komputer', terlambat: 6, denda: 6000 },
            { id: 3, nama: 'Donny Kurniawan', buku: 'Struktur Data & Algoritma', terlambat: 10, denda: 10000 }
        ];

        let dendaToProcess = null;
        let dendaToDeleteId = null;

        const tabelDenda = new DataTable('#tabelDenda', {
            data: dataDenda,
            columns: [
                { data: 'nama' },
                { data: 'buku' },
                { data: 'terlambat', className: 'text-danger fw-bold', render: (data) => `${data} Hari` },
                { data: 'denda', render: (data) => `Rp ${new Intl.NumberFormat('id-ID').format(data)}` },
                { 
                    data: 'id',
                    orderable: false,
                    render: function(data) {
                        return `
                            <button class="btn btn-sm btn-success btn-bayar me-1" data-id="${data}" title="Bayar Denda"><i class="fas fa-dollar-sign"></i></button>
                            <button class="btn btn-sm btn-danger btn-hapus" data-id="${data}" title="Hapus Data"><i class="fas fa-trash"></i></button>
                        `;
                    }
                }
            ]
        });

        function refreshDendaTable() {
            tabelDenda.clear().rows.add(dataDenda).draw();
        }

        // Event listener untuk tombol Bayar atau Hapus di tabel
        $('#tabelDenda tbody').on('click', 'button', function() {
            const id = $(this).data('id');

            if ($(this).hasClass('btn-bayar')) {
                dendaToProcess = dataDenda.find(d => d.id == id);
                
                $('#nama-anggota-denda').text(dendaToProcess.nama);
                $('#total-denda-display').text(`Rp ${new Intl.NumberFormat('id-ID').format(dendaToProcess.denda)}`);
                $('#uang-tunai-denda').val('');
                $('#kembalian-denda').text('Rp 0');

                const bayarDendaModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('bayarDendaModal'));
                bayarDendaModal.show();
            }

            if ($(this).hasClass('btn-hapus')) {
                dendaToDeleteId = id;
                const confirmDeleteModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('confirmDeleteModal'));
                confirmDeleteModal.show();
            }
        });

        $('#uang-tunai-denda').on('input', function() {
            const totalDenda = dendaToProcess ? dendaToProcess.denda : 0;
            const uangTunai = parseFloat($(this).val()) || 0;
            const kembalian = uangTunai - totalDenda;
            $('#kembalian-denda').text(`Rp ${new Intl.NumberFormat('id-ID').format(kembalian >= 0 ? kembalian : 0)}`);
        });

        $('#btn-konfirmasi-bayar-denda').on('click', function() {
            dataDenda = dataDenda.filter(d => d.id !== dendaToProcess.id);
            refreshDendaTable();
            bootstrap.Modal.getInstance(document.getElementById('bayarDendaModal')).hide();
            showToast('Pembayaran denda berhasil diproses!');
        });
        
        $('#confirmDeleteBtn').on('click', function() {
            dataDenda = dataDenda.filter(d => d.id != dendaToDeleteId);
            refreshDendaTable();
            bootstrap.Modal.getInstance(document.getElementById('confirmDeleteModal')).hide();
            showToast('Data denda berhasil dihapus!');
        });
    }
    
    // ===============================================
    // FUNGSI UNTUK HALAMAN MANAJEMEN KATALOG (LENGKAP)
    // ===============================================
    if ($('#tabelBuku').length) {
        let bookData = [
            { id: 1, sampul: 'https://i.ibb.co/0Jq4zT0/panadol.jpg', judul: 'Dasar-Dasar Pemrograman', pengarang: 'Dr. John Doe', kategori: 'Komputer', stok: 5, status: 'Tersedia' },
            { id: 2, sampul: 'https://i.ibb.co/z5pBfK2/betadine.jpg', judul: 'Pengantar Jaringan Komputer', pengarang: 'Prof. Jane Smith', kategori: 'Komputer', stok: 0, status: 'Habis' },
            { id: 3, sampul: 'https://i.ibb.co/yQxGvP0/enervon-c.jpg', judul: 'Laskar Pelangi', pengarang: 'Andrea Hirata', kategori: 'Fiksi', stok: 12, status: 'Tersedia' },
            { id: 4, sampul: 'https://i.ibb.co/k2L3sS1/bodrex.jpg', judul: 'Cosmos', pengarang: 'Carl Sagan', kategori: 'Sains', stok: 3, status: 'Dipinjam' }
        ];

        const bukuModal = new bootstrap.Modal(document.getElementById('bukuModal'));
        const confirmDeleteBukuModal = new bootstrap.Modal(document.getElementById('confirmDeleteBukuModal')); // Inisialisasi modal hapus
        let bookToDeleteId = null;

        const tabelBuku = new DataTable('#tabelBuku', {
            data: bookData,
            columns: [
                { data: 'sampul', render: (data) => `<img src="${data}" class="book-cover-thumbnail">`, orderable: false },
                { data: 'judul' },
                { data: 'pengarang' },
                { data: 'kategori' },
                { data: 'stok' },
                { data: 'status', render: (data) => {
                    let color = '';
                    if(data === 'Tersedia') color = 'success';
                    else if(data === 'Dipinjam') color = 'warning text-dark';
                    else if(data === 'Habis') color = 'danger';
                    return `<span class="badge bg-${color}">${data}</span>`;
                }},
                // [PERBAIKAN] Menambahkan tombol Hapus
                { 
                    data: 'id', 
                    orderable: false,
                    render: (id) => `
                        <button class="btn btn-sm btn-outline-primary btn-edit-buku me-1" data-id="${id}" title="Edit"><i class="fas fa-pencil-alt"></i></button>
                        <button class="btn btn-sm btn-outline-danger btn-hapus-buku" data-id="${id}" title="Hapus"><i class="fas fa-trash"></i></button>
                    `
                }
            ]
        });

        function refreshBukuTable() {
            tabelBuku.clear().rows.add(bookData).draw();
        }

        $('#filterKategoriBuku').on('change', function(){
            tabelBuku.column(3).search(this.value).draw();
        });

        // Event listener untuk tombol Edit atau Hapus di tabel
        $('#tabelBuku tbody').on('click', 'button', function() {
            const id = $(this).data('id');

            if ($(this).hasClass('btn-edit-buku')) {
                const book = bookData.find(b => b.id == id);
                $('#bukuModalLabel').text('Edit Buku');
                $('#bukuId').val(book.id);
                $('#bukuJudul').val(book.judul);
                $('#bukuPengarang').val(book.pengarang);
                $('#bukuKategori').val(book.kategori);
                $('#bukuStok').val(book.stok);
                $('#sampulPreview').attr('src', book.sampul);
                bukuModal.show();
            }

            if ($(this).hasClass('btn-hapus-buku')) {
                bookToDeleteId = id;
                confirmDeleteBukuModal.show();
            }
});

        // [KODE BARU] Event listener untuk konfirmasi hapus
        $('#btn-konfirmasi-hapus-buku').on('click', function() {
            bookData = bookData.filter(b => b.id != bookToDeleteId);
            refreshBukuTable();
            confirmDeleteBukuModal.hide();
            showToast('Buku berhasil dihapus dari katalog!');
        });
    }





 // ===============================================
    // FUNGSI UNTUK HALAMAN MANAJEMEN ANGGOTA (LENGKAP)
    // ===============================================
    if ($('#tabelAnggota').length) {
        let anggotaData = [
            { id: 1, nim: '12345', nama: 'Budi Santoso', tipe: 'Mahasiswa', pinjaman: 1, status: 'Aktif', riwayat: [{buku:'Dasar Pemrograman', tglPinjam:'2025-08-01', tglKembali:'2025-08-06'}] },
            { id: 2, nim: '12346', nama: 'Citra Lestari', tipe: 'Mahasiswa', pinjaman: 0, status: 'Aktif', riwayat: [] },
            { id: 3, nim: '12347', nama: 'Donny Kurniawan', tipe: 'Dosen', pinjaman: 2, status: 'Aktif', riwayat: [{buku:'Struktur Data', tglPinjam:'2025-08-03', tglKembali:'-'}, {buku:'Jaringan Komputer', tglPinjam:'2025-08-03', tglKembali:'-'}] },
            { id: 4, nim: '12348', nama: 'Adonia Vincent', tipe: 'Staf', pinjaman: 0, status: 'Tidak Aktif', riwayat: [] }
        ];

        const anggotaModal = new bootstrap.Modal(document.getElementById('anggotaModal'));
        const detailAnggotaModal = new bootstrap.Modal(document.getElementById('detailAnggotaModal'));
        const confirmDeleteModal = new bootstrap.Modal(document.getElementById('confirmDeleteModal')); // Inisialisasi modal hapus
        let anggotaToDeleteId = null; // Variabel untuk menyimpan ID yang akan dihapus

        const tabelAnggota = new DataTable('#tabelAnggota', {
            data: anggotaData,
            columns: [
                { data: 'nim' },
                { data: 'nama' },
                { data: 'tipe' },
                { data: 'pinjaman' },
                { data: 'status', render: (data) => `<span class="badge ${data === 'Aktif' ? 'bg-success' : 'bg-secondary'}">${data}</span>` },
                { 
                    data: 'id',
                    orderable: false,
                    render: function(id) {
                        return `
                            <button class="btn btn-sm btn-outline-info btn-detail me-1" data-id="${id}" title="Lihat Detail"><i class="fas fa-eye"></i></button>
                            <button class="btn btn-sm btn-outline-primary btn-edit me-1" data-id="${id}" title="Edit"><i class="fas fa-pencil-alt"></i></button>
                            <button class="btn btn-sm btn-outline-danger btn-delete" data-id="${id}" title="Hapus"><i class="fas fa-trash"></i></button>
                        `;
                    }
                }
            ]
        });

        function refreshAnggotaTable() {
            tabelAnggota.clear().rows.add(anggotaData).draw();
        }

        // Event listener untuk tombol di dalam tabel
        $('#tabelAnggota tbody').on('click', 'button', function() {
            const id = $(this).data('id');
            const anggota = anggotaData.find(a => a.id == id);

            if ($(this).hasClass('btn-detail')) {
                // ... (logika untuk detail modal tetap sama) ...
                let riwayatHTML = '<p>Belum ada riwayat.</p>';
                if (anggota.riwayat.length > 0) {
                    riwayatHTML = '<table class="table table-sm"><thead><tr><th>Buku</th><th>Tgl Pinjam</th><th>Tgl Kembali</th></tr></thead><tbody>';
                    anggota.riwayat.forEach(r => {
                        riwayatHTML += `<tr><td>${r.buku}</td><td>${r.tglPinjam}</td><td>${r.tglKembali}</td></tr>`;
                    });
                    riwayatHTML += '</tbody></table>';
                }
                const detailHTML = `<h5>${anggota.nama} (${anggota.nim})</h5><p>Status: ${anggota.status} | Tipe: ${anggota.tipe}</p><hr><h6>Riwayat Peminjaman</h6>${riwayatHTML}`;
                $('#detailAnggotaBody').html(detailHTML);
                detailAnggotaModal.show();
            }

            if ($(this).hasClass('btn-edit')) {
                // ... (logika untuk edit modal tetap sama) ...
                $('#anggotaModalLabel').text('Edit Anggota');
                $('#anggotaId').val(anggota.id);
                $('#anggotaNama').val(anggota.nama);
                $('#anggotaNIM').val(anggota.nim);
                $('#anggotaTipe').val(anggota.tipe);
                $('#anggotaStatus').val(anggota.status);
                anggotaModal.show();
            }

            // [PERBAIKAN] Logika tombol Hapus kini menggunakan modal
            if ($(this).hasClass('btn-delete')) {
                anggotaToDeleteId = id; // Simpan ID anggota yang akan dihapus
                confirmDeleteModal.show(); // Tampilkan modal konfirmasi
            }
        });

        // [KODE BARU] Event listener untuk konfirmasi hapus di modal
        $('#confirmDeleteBtn').on('click', function() {
            if (anggotaToDeleteId) {
                anggotaData = anggotaData.filter(a => a.id != anggotaToDeleteId);
                refreshAnggotaTable();
                confirmDeleteModal.hide();
                showToast('Anggota berhasil dihapus!');
                anggotaToDeleteId = null; // Reset ID
            }
        });
    }

    // ===============================================
    // FUNGSI UNTUK HALAMAN LAPORAN
    // ===============================================
    if ($('#laporanTable').length) {
        
        // --- Inisialisasi DateRangePicker ---
        var start = moment().subtract(29, 'days');
        var end = moment();
        function cb(start, end) {
            $('#reportrange span').html(start.format('D MMMM YYYY') + ' - ' + end.format('D MMMM YYYY'));
        }
        $('#reportrange').daterangepicker({ startDate: start, endDate: end, ranges: { 'Hari Ini': [moment(), moment()], 'Kemarin': [moment().subtract(1, 'days'), moment().subtract(1, 'days')], '7 Hari Terakhir': [moment().subtract(6, 'days'), moment()], '30 Hari Terakhir': [moment().subtract(29, 'days'), moment()], 'Bulan Ini': [moment().startOf('month'), moment().endOf('month')] } }, cb);
        cb(start, end);

        // --- Inisialisasi Grafik Sirkulasi ---
        const sirkulasiChartCtx = document.getElementById('sirkulasiChart');
        if (sirkulasiChartCtx) {
            new Chart(sirkulasiChartCtx, {
                type: 'line',
                data: {
                    labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
                    datasets: [
                        { label: 'Peminjaman', data: [12, 19, 15, 25, 22, 30], borderColor: '#0d6efd', fill: false, tension: 0.3 },
                        { label: 'Pengembalian', data: [8, 15, 10, 18, 17, 25], borderColor: '#198754', fill: false, tension: 0.3 }
                    ]
                },
                options: { responsive: true, maintainAspectRatio: false }
            });
        }
        
        // --- Inisialisasi Grafik Anggota Aktif ---
        const anggotaAktifCtx = document.getElementById('anggotaAktifChart');
        if (anggotaAktifCtx) {
             new Chart(anggotaAktifCtx, {
                type: 'bar',
                data: {
                    labels: ['Budi S.', 'Citra L.', 'Donny K.', 'Adonia V.', 'Ratna H.'],
                    datasets: [{ 
                        label: 'Jumlah Buku Dipinjam', 
                        data: [12, 9, 8, 7, 5], 
                        backgroundColor: ['#0d6efd', '#198754', '#ffc107', '#6c757d', '#0dcaf0']
                    }]
                },
                options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
            });
        }
        
        // --- Inisialisasi Tabel Detail ---
        $('#laporanTable').DataTable({
            data: [
                { id: 'PINJAM-001', tanggal: '2025-08-06', anggota: 'Budi Santoso', jenis: 'Peminjaman', status: 'Dipinjam' },
                { id: 'KEMBALI-001', tanggal: '2025-08-06', anggota: 'Citra Lestari', jenis: 'Pengembalian', status: 'Selesai' },
            ],
            columns: [
                { data: 'id' }, { data: 'tanggal' }, { data: 'anggota' },
                { data: 'jenis', render: jenis => `<span class="badge ${jenis === 'Peminjaman' ? 'bg-primary' : 'bg-info'}">${jenis}</span>` },
                { data: 'status', render: data => `<span class="badge ${data === 'Dipinjam' ? 'bg-warning text-dark' : 'bg-success'}">${data}</span>` }
            ]
        });
    }

    // ===============================================
    // FUNGSI UNTUK HALAMAN PENGATURAN
    // ===============================================
    if ($('#pengaturanTab').length) {
        // Logika untuk tombol simpan (menampilkan notifikasi toast)
        $('.config-form').on('submit', function(e) {
            e.preventDefault();
            showToast('Pengaturan berhasil disimpan!');
        });
    }
});