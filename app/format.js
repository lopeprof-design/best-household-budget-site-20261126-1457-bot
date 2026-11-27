// PundiRumah — format angka dan tanggal ke Bahasa Indonesia.

const NAMA_BULAN = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

// 1250000 -> "Rp 1.250.000"
export function fmtIDR(nilai) {
  const n = Math.round(Number(nilai) || 0);
  return "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// 1250000 -> "Rp 1,25 jt" (untuk label grafik yang sempit).
export function fmtSingkat(nilai) {
  const n = Number(nilai) || 0;
  if (n >= 1000000) {
    const jt = n / 1000000;
    const teks = Number.isInteger(jt) ? String(jt) : jt.toFixed(2).replace(".", ",");
    return "Rp " + teks + " jt";
  }
  if (n >= 1000) return "Rp " + Math.round(n / 1000) + " rb";
  return "Rp " + n;
}

// "2026-11-02" -> "2 Nov 2026"
export function fmtTanggal(iso) {
  const [tahun, bulan, hari] = iso.split("-").map(Number);
  return `${hari} ${NAMA_BULAN[bulan - 1]} ${tahun}`;
}

// Persen pemakaian anggaran, dibulatkan.
export function persen(pakai, anggaran) {
  if (!anggaran) return 0;
  return Math.round((pakai / anggaran) * 100);
}

// Loloskan teks pengguna sebelum disisipkan ke HTML.
export function lolos(teks) {
  return String(teks)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
