// PundiRumah — perute hash dan pengikat interaksi. Semua halaman dirender
// dari state yang sama; setiap aksi pengguna menyimpan state lalu merender
// ulang halaman yang sedang dibuka.

import { BULAN } from "./data.js";
import { fmtIDR } from "./format.js";
import {
  muatState, totalPemasukan, terpakaiPerKategori, tambahTransaksi,
  ubahAnggaran, tambahTabungan, tandaiLunas,
} from "./store.js";
import {
  renderBeranda, renderTransaksi, renderAnggaran, renderTujuan,
  renderTagihan, renderLaporan, renderSimulasi,
} from "./views.js";

const state = muatState();
const app = document.getElementById("app");

// Keadaan antarmuka halaman transaksi (filter + pesan sesudah simpan).
const ui = { kategori: "", urut: "terbaru", pesan: "" };

const RUTE = {
  "": () => renderBeranda(state),
  transaksi: () => renderTransaksi(state, ui),
  anggaran: () => renderAnggaran(state, ui),
  tujuan: () => renderTujuan(state, ui),
  tagihan: () => renderTagihan(state, ui),
  laporan: () => renderLaporan(state),
  simulasi: () => renderSimulasi(state),
};

function ruteAktif() {
  return location.hash.replace(/^#\/?/, "").split("/")[0];
}

function render() {
  const rute = ruteAktif();
  const tampilkan = RUTE[rute] || RUTE[""];
  app.innerHTML = tampilkan();
  document.title = `PundiRumah — ${BULAN}`;
  document.querySelectorAll("[data-nav]").forEach((tautan) => {
    const aktif = (tautan.dataset.nav === "home" && rute === "") || tautan.dataset.nav === rute;
    if (aktif) tautan.setAttribute("aria-current", "page");
    else tautan.removeAttribute("aria-current");
  });
  if (rute === "simulasi") hitungSimulasi();
  window.scrollTo(0, 0);
}

function hitungSimulasi() {
  const slider = [...document.querySelectorAll("[data-sim]")];
  if (!slider.length) return;
  const tetap = state.kategori
    .filter((k) => !slider.some((s) => s.dataset.sim === k.id))
    .reduce((s, k) => s + k.anggaran, 0);
  let diubah = 0;
  for (const s of slider) {
    diubah += Number(s.value);
    const label = document.getElementById("nilai-" + s.dataset.sim);
    if (label) label.textContent = fmtIDR(Number(s.value));
  }
  const keluar = tetap + diubah;
  const sisa = totalPemasukan(state) - keluar;
  const elKeluar = document.getElementById("sim-keluar");
  const elSisa = document.getElementById("sim-sisa");
  const elPesan = document.getElementById("sim-pesan");
  if (elKeluar) elKeluar.textContent = fmtIDR(keluar);
  if (elSisa) elSisa.textContent = fmtIDR(sisa);
  if (elPesan) {
    elPesan.textContent = sisa >= 4000000
      ? "Sisa sebesar ini cukup untuk menambah dana darurat Rp 500.000 tiap bulan."
      : sisa >= 0
        ? "Masih ada sisa, tapi lebih tipis dari bulan ini. Periksa lagi kategori makan di luar."
        : "Pengeluaran melebihi pemasukan sebesar " + fmtIDR(-sisa) + ". Turunkan salah satu slider di atas.";
  }
}

app.addEventListener("submit", (e) => {
  const form = e.target;
  if (form.hasAttribute("data-form-transaksi")) {
    e.preventDefault();
    const data = new FormData(form);
    const jumlah = Math.round(Number(data.get("jumlah")));
    if (!data.get("uraian") || !jumlah || jumlah <= 0) return;
    tambahTransaksi(state, {
      tanggal: String(data.get("tanggal") || "2026-11-27"),
      kategori: String(data.get("kategori")),
      uraian: String(data.get("uraian")).trim(),
      jumlah,
    });
    ui.pesan = `Tersimpan: ${String(data.get("uraian")).trim()} sebesar ${fmtIDR(jumlah)}.`;
    render();
  }
  if (form.hasAttribute("data-form-anggaran")) {
    e.preventDefault();
    const data = new FormData(form);
    const id = form.dataset.formAnggaran;
    const nilai = Math.round(Number(data.get("anggaran")));
    if (ubahAnggaran(state, id, nilai)) {
      ui.pesan = `Anggaran diperbarui menjadi ${fmtIDR(nilai)}.`;
      render();
    }
  }
  if (form.hasAttribute("data-form-tujuan")) {
    e.preventDefault();
    const data = new FormData(form);
    const id = form.dataset.formTujuan;
    const jumlah = Math.round(Number(data.get("jumlah")));
    const tujuan = state.tujuan.find((g) => g.id === id);
    if (tujuan && tambahTabungan(state, id, jumlah)) {
      ui.pesan = `Ditambahkan ${fmtIDR(jumlah)} ke ${tujuan.nama}. Terkumpul sekarang ${fmtIDR(tujuan.terkumpul)}.`;
      render();
    }
  }
});

app.addEventListener("change", (e) => {
  const el = e.target;
  if (el.dataset.filter === "kategori") { ui.kategori = el.value; render(); }
  if (el.dataset.filter === "urut") { ui.urut = el.value; render(); }
});

app.addEventListener("input", (e) => {
  if (e.target.hasAttribute("data-sim")) hitungSimulasi();
});

app.addEventListener("click", (e) => {
  const tombol = e.target.closest("[data-action]");
  if (!tombol) return;
  if (tombol.dataset.action === "lunas") {
    const tagihan = state.tagihan.find((b) => b.id === tombol.dataset.id);
    if (tagihan && tandaiLunas(state, tagihan.id)) {
      ui.pesan = `${tagihan.nama} ditandai lunas.`;
      render();
    }
  }
});

window.addEventListener("hashchange", () => {
  ui.pesan = "";
  render();
});

render();
