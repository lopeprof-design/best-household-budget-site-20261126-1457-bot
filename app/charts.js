// PundiRumah — grafik SVG dan batang yang digambar dari data sendiri,
// tanpa pustaka dan tanpa gambar dari luar.

import { fmtIDR, fmtSingkat } from "./format.js";

// Donat pengeluaran per kategori. `bagian` berisi {nama, warna, nilai}.
export function donutSVG(bagian, total) {
  const r = 70;
  const keliling = 2 * Math.PI * r;
  let offset = 0;
  const potongan = bagian
    .filter((b) => b.nilai > 0)
    .map((b) => {
      const panjang = (b.nilai / total) * keliling;
      const svg =
        `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${b.warna}" stroke-width="30" ` +
        `stroke-dasharray="${panjang.toFixed(1)} ${(keliling - panjang).toFixed(1)}" ` +
        `stroke-dashoffset="${(-offset).toFixed(1)}" />`;
      offset += panjang;
      return svg;
    })
    .join("");
  return `
<svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="Donat pengeluaran per kategori, total ${fmtIDR(total)}">
  <circle cx="90" cy="90" r="${r}" fill="none" stroke="#ece7d8" stroke-width="30" />
  ${potongan}
  <text x="90" y="84" text-anchor="middle" font-size="13" fill="#6b7280">Total belanja</text>
  <text x="90" y="104" text-anchor="middle" font-size="15" font-weight="700" fill="#22302a">${fmtSingkat(total)}</text>
</svg>`;
}

// Batang perbandingan pemasukan vs pengeluaran lima bulan terakhir.
export function batangBulananHTML(riwayat) {
  const maks = Math.max(...riwayat.map((r) => Math.max(r.pemasukan, r.pengeluaran)));
  const kolom = riwayat
    .map((r) => {
      const tinggiMasuk = Math.max(4, Math.round((r.pemasukan / maks) * 130));
      const tinggiKeluar = Math.max(4, Math.round((r.pengeluaran / maks) * 130));
      return `
      <div class="kolom">
        <span class="nilai-batang">${fmtSingkat(r.pemasukan)}</span>
        <div style="display:flex; gap:5px; align-items:end; height:130px;">
          <div class="batang pendapatan" style="height:${tinggiMasuk}px; width:26px;" title="Pemasukan ${r.bulan}: ${fmtIDR(r.pemasukan)}"></div>
          <div class="batang" style="height:${tinggiKeluar}px; width:26px;" title="Pengeluaran ${r.bulan}: ${fmtIDR(r.pengeluaran)}"></div>
        </div>
        <span class="label-batang">${r.bulan}</span>
      </div>`;
    })
    .join("");
  return `
<div class="grafik-batang">${kolom}</div>
<p class="muted"><span class="titik" style="background:#d9a441"></span> Pemasukan &nbsp;·&nbsp;
<span class="titik" style="background:#1e4d33"></span> Pengeluaran</p>`;
}
