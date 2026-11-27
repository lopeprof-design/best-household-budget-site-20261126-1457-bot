// PundiRumah — penyimpanan dan hitungan. Data hidup di localStorage agar
// perubahan pengguna (transaksi baru, anggaran diubah, tabungan ditambah,
// tagihan dilunasi) tersimpan di perambannya sendiri, tanpa server.

import { KATEGORI, PEMASUKAN, TRANSAKSI, TUJUAN, TAGIHAN } from "./data.js";

const KUNCI = "pundirumah-v1";

function salinDataAwal() {
  return {
    pemasukan: PEMASUKAN.map((x) => ({ ...x })),
    transaksi: TRANSAKSI.map((x) => ({ ...x })),
    kategori: KATEGORI.map((x) => ({ ...x })),
    tujuan: TUJUAN.map((x) => ({ ...x })),
    tagihan: TAGIHAN.map((x) => ({ ...x })),
  };
}

export function muatState() {
  try {
    const mentah = localStorage.getItem(KUNCI);
    if (mentah) {
      const data = JSON.parse(mentah);
      if (data && Array.isArray(data.transaksi) && Array.isArray(data.kategori)) return data;
    }
  } catch (_) {
    // localStorage tidak tersedia (mis. mode privat ketat): pakai data awal saja.
  }
  return salinDataAwal();
}

export function simpanState(state) {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(state));
  } catch (_) {
    // Penyimpanan penuh atau ditolak: situs tetap jalan untuk sesi ini.
  }
}

export function resetState() {
  try {
    localStorage.removeItem(KUNCI);
  } catch (_) { /* abaikan */ }
  return salinDataAwal();
}

export function totalPemasukan(state) {
  return state.pemasukan.reduce((s, p) => s + p.jumlah, 0);
}

export function totalPengeluaran(state) {
  return state.transaksi.reduce((s, t) => s + t.jumlah, 0);
}

export function terpakaiPerKategori(state) {
  const hasil = {};
  for (const k of state.kategori) hasil[k.id] = 0;
  for (const t of state.transaksi) {
    if (hasil[t.kategori] !== undefined) hasil[t.kategori] += t.jumlah;
  }
  return hasil;
}

export function namaKategori(state, id) {
  const k = state.kategori.find((x) => x.id === id);
  return k ? k.nama : id;
}

export function tambahTransaksi(state, { tanggal, kategori, uraian, jumlah }) {
  const id = "u" + Date.now().toString(36);
  state.transaksi.push({ id, tanggal, kategori, uraian, jumlah });
  simpanState(state);
  return id;
}

export function ubahAnggaran(state, id, anggaranBaru) {
  const k = state.kategori.find((x) => x.id === id);
  if (!k) return false;
  k.anggaran = Math.max(0, Math.round(anggaranBaru));
  simpanState(state);
  return true;
}

export function tambahTabungan(state, id, jumlah) {
  const g = state.tujuan.find((x) => x.id === id);
  if (!g) return false;
  g.terkumpul = Math.min(g.target, g.terkumpul + Math.max(0, Math.round(jumlah)));
  simpanState(state);
  return true;
}

export function tandaiLunas(state, id) {
  const b = state.tagihan.find((x) => x.id === id);
  if (!b) return false;
  b.lunas = true;
  simpanState(state);
  return true;
}
