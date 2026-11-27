// PundiRumah — data awal Keluarga Santoso, November 2026.
// Semua angka konsisten: pemasukan Rp 18.750.000, pengeluaran Rp 14.682.000,
// sisa Rp 4.068.000. Tanggal memakai bulan berjalan situs ini (November 2026).

export const BULAN = "November 2026";
export const HARI_INI = "27 November 2026";

export const WARNA_KATEGORI = {
  dapur: "#1e4d33",
  makan: "#c2571f",
  transport: "#d9a441",
  rumah: "#4a7fa5",
  pendidikan: "#7a4a8f",
  kesehatan: "#3d8b6f",
  cicilan: "#5b564a",
  hiburan: "#b3546e",
  lain: "#8a8f98",
};

export const KATEGORI = [
  { id: "dapur", nama: "Belanja Dapur & Sembako", anggaran: 3500000 },
  { id: "makan", nama: "Makan di Luar & Jajan", anggaran: 1200000 },
  { id: "transport", nama: "Transport & Bensin", anggaran: 1500000 },
  { id: "rumah", nama: "Listrik, Air & Internet", anggaran: 1100000 },
  { id: "pendidikan", nama: "Pendidikan Anak", anggaran: 2800000 },
  { id: "kesehatan", nama: "Kesehatan", anggaran: 800000 },
  { id: "cicilan", nama: "Cicilan Rumah (KPR)", anggaran: 3200000 },
  { id: "hiburan", nama: "Hiburan & Langganan", anggaran: 600000 },
  { id: "lain", nama: "Lain-lain", anggaran: 1000000 },
];

// Pemasukan bulan ini (4 sumber, total Rp 18.750.000).
export const PEMASUKAN = [
  { id: "m1", tanggal: "2026-11-01", sumber: "Gaji Budi Santoso", jumlah: 12000000 },
  { id: "m2", tanggal: "2026-11-15", sumber: "Usaha katering Sari", jumlah: 5400000 },
  { id: "m3", tanggal: "2026-11-20", sumber: "Penjualan barang bekas & cashback", jumlah: 1000000 },
  { id: "m4", tanggal: "2026-11-25", sumber: "Bunga deposito & tabungan", jumlah: 350000 },
];

// Pengeluaran bulan ini (35 transaksi, total Rp 14.682.000).
export const TRANSAKSI = [
  { id: "t01", tanggal: "2026-11-01", kategori: "lain", uraian: "Laundry kiloan", jumlah: 50000 },
  { id: "t02", tanggal: "2026-11-02", kategori: "dapur", uraian: "Belanja pasar Minggu", jumlah: 486000 },
  { id: "t03", tanggal: "2026-11-03", kategori: "makan", uraian: "Warung Padang sekeluarga", jumlah: 145000 },
  { id: "t04", tanggal: "2026-11-04", kategori: "transport", uraian: "Bensin motor & mobil", jumlah: 250000 },
  { id: "t05", tanggal: "2026-11-05", kategori: "cicilan", uraian: "Cicilan KPR Bank", jumlah: 3200000 },
  { id: "t06", tanggal: "2026-11-05", kategori: "kesehatan", uraian: "Apotek — vitamin & obat", jumlah: 185000 },
  { id: "t07", tanggal: "2026-11-06", kategori: "transport", uraian: "Parkir & tol", jumlah: 132000 },
  { id: "t08", tanggal: "2026-11-07", kategori: "pendidikan", uraian: "SPP Dimas (SMP)", jumlah: 1500000 },
  { id: "t09", tanggal: "2026-11-07", kategori: "pendidikan", uraian: "SPP Putri (SD)", jumlah: 1300000 },
  { id: "t10", tanggal: "2026-11-08", kategori: "dapur", uraian: "Superindo — belanja mingguan", jumlah: 512500 },
  { id: "t11", tanggal: "2026-11-09", kategori: "makan", uraian: "Ayam geprek sekeluarga", jumlah: 210000 },
  { id: "t12", tanggal: "2026-11-10", kategori: "rumah", uraian: "Internet rumah", jumlah: 368500 },
  { id: "t13", tanggal: "2026-11-10", kategori: "lain", uraian: "Hadiah ulang tahun tetangga", jumlah: 350000 },
  { id: "t14", tanggal: "2026-11-11", kategori: "transport", uraian: "Bensin motor & mobil", jumlah: 250000 },
  { id: "t15", tanggal: "2026-11-12", kategori: "dapur", uraian: "Belanja pasar Minggu", jumlah: 398000 },
  { id: "t16", tanggal: "2026-11-13", kategori: "hiburan", uraian: "Bioskop sekeluarga", jumlah: 250000 },
  { id: "t17", tanggal: "2026-11-14", kategori: "makan", uraian: "Kopi & roti pagi", jumlah: 86000 },
  { id: "t18", tanggal: "2026-11-15", kategori: "rumah", uraian: "Air PDAM", jumlah: 214000 },
  { id: "t19", tanggal: "2026-11-15", kategori: "transport", uraian: "Ojek online", jumlah: 180000 },
  { id: "t20", tanggal: "2026-11-16", kategori: "dapur", uraian: "Superindo — belanja mingguan", jumlah: 624000 },
  { id: "t21", tanggal: "2026-11-16", kategori: "lain", uraian: "Perbaiki kipas angin", jumlah: 250000 },
  { id: "t22", tanggal: "2026-11-17", kategori: "kesehatan", uraian: "Periksa gigi Putri", jumlah: 227000 },
  { id: "t23", tanggal: "2026-11-18", kategori: "makan", uraian: "Makan malam di luar", jumlah: 320000 },
  { id: "t24", tanggal: "2026-11-18", kategori: "transport", uraian: "Bensin motor & mobil", jumlah: 250000 },
  { id: "t25", tanggal: "2026-11-19", kategori: "dapur", uraian: "Tukang sayur keliling", jumlah: 455000 },
  { id: "t26", tanggal: "2026-11-20", kategori: "rumah", uraian: "Listrik PLN", jumlah: 486000 },
  { id: "t27", tanggal: "2026-11-20", kategori: "hiburan", uraian: "Buku & majalah anak", jumlah: 150000 },
  { id: "t28", tanggal: "2026-11-21", kategori: "transport", uraian: "Servis ringan motor", jumlah: 120000 },
  { id: "t29", tanggal: "2026-11-22", kategori: "makan", uraian: "Bakso & es teh", jumlah: 125000 },
  { id: "t30", tanggal: "2026-11-23", kategori: "dapur", uraian: "Belanja pasar Minggu", jumlah: 389000 },
  { id: "t31", tanggal: "2026-11-24", kategori: "lain", uraian: "Pakaian anak", jumlah: 350000 },
  { id: "t32", tanggal: "2026-11-25", kategori: "transport", uraian: "Bensin motor & mobil", jumlah: 250000 },
  { id: "t33", tanggal: "2026-11-25", kategori: "hiburan", uraian: "Langganan streaming", jumlah: 169000 },
  { id: "t34", tanggal: "2026-11-26", kategori: "makan", uraian: "Jajan anak sekolah", jumlah: 100000 },
  { id: "t35", tanggal: "2026-11-27", kategori: "dapur", uraian: "Superindo — belanja mingguan", jumlah: 350000 },
];

// Tujuan menabung keluarga.
export const TUJUAN = [
  { id: "g1", nama: "Dana Darurat", target: 25000000, terkumpul: 18750000, catatan: "Cukup untuk 5 bulan biaya hidup bila penghasilan berhenti." },
  { id: "g2", nama: "Liburan Keluarga ke Yogyakarta", target: 8000000, terkumpul: 5200000, catatan: "Berangkat saat libur sekolah Desember — kereta, hotel, dan makan." },
  { id: "g3", nama: "Motor Baru untuk Dimas", target: 12000000, terkumpul: 3600000, catatan: "Dimas menabung Rp 300.000 tiap bulan dari uang saku dan les." },
];

// Tagihan rutin bulan ini.
export const TAGIHAN = [
  { id: "b1", nama: "BPJS Kesehatan", jumlah: 350000, jatuhTempo: "2026-11-01", lunas: true },
  { id: "b2", nama: "Cicilan KPR Bank", jumlah: 3200000, jatuhTempo: "2026-11-05", lunas: true },
  { id: "b3", nama: "SPP Dimas (SMP)", jumlah: 1500000, jatuhTempo: "2026-11-07", lunas: true },
  { id: "b4", nama: "SPP Putri (SD)", jumlah: 1300000, jatuhTempo: "2026-11-07", lunas: true },
  { id: "b5", nama: "Internet rumah", jumlah: 368500, jatuhTempo: "2026-11-10", lunas: true },
  { id: "b6", nama: "Air PDAM", jumlah: 214000, jatuhTempo: "2026-11-15", lunas: true },
  { id: "b7", nama: "Listrik PLN", jumlah: 486000, jatuhTempo: "2026-11-20", lunas: true },
  { id: "b8", nama: "Langganan streaming", jumlah: 169000, jatuhTempo: "2026-11-25", lunas: true },
  { id: "b9", nama: "Iuran RT & keamanan", jumlah: 50000, jatuhTempo: "2026-11-28", lunas: false },
];

// Perbandingan lima bulan terakhir (pengeluaran vs pemasukan).
export const RIWAYAT_BULANAN = [
  { bulan: "Jul", pemasukan: 18250000, pengeluaran: 13940000 },
  { bulan: "Agu", pemasukan: 18500000, pengeluaran: 14120000 },
  { bulan: "Sep", pemasukan: 18750000, pengeluaran: 14455000 },
  { bulan: "Okt", pemasukan: 18750000, pengeluaran: 15010000 },
  { bulan: "Nov", pemasukan: 18750000, pengeluaran: 14682000 },
];
