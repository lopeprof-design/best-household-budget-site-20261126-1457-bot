// PundiRumah — tampilan tujuh halaman: beranda, transaksi, anggaran,
// tujuan menabung, tagihan, laporan, dan simulasi. Setiap halaman dirender
// dari state yang sama, jadi angka di semua halaman selalu cocok.

import { BULAN, HARI_INI, WARNA_KATEGORI, RIWAYAT_BULANAN } from "./data.js";
import { fmtIDR, fmtSingkat, fmtTanggal, persen, lolos } from "./format.js";
import {
  totalPemasukan, totalPengeluaran, terpakaiPerKategori, namaKategori,
} from "./store.js";
import { donutSVG, batangBulananHTML } from "./charts.js";

function lencanaPersen(p) {
  if (p > 100) return `<span class="lencana lewat">${p}% · lewat</span>`;
  if (p === 100) return `<span class="lencana ok">${p}% · pas</span>`;
  if (p >= 90) return `<span class="lencana awas">${p}% · hampir habis</span>`;
  return `<span class="lencana ok">${p}%</span>`;
}

function barisAnggaran(state, k, pakai) {
  const p = persen(pakai, k.anggaran);
  const kelas = p > 100 ? "lewat" : p >= 90 ? "awas" : "";
  const sisa = k.anggaran - pakai;
  const teksSisa = sisa >= 0
    ? `Sisa ${fmtIDR(sisa)}`
    : `Lebih ${fmtIDR(-sisa)} dari anggaran`;
  return `
  <div class="baris-anggaran">
    <div class="kepala">
      <span class="nama">${lolos(k.nama)}</span>
      <span class="angka">${fmtIDR(pakai)} <span class="muted">dari ${fmtIDR(k.anggaran)}</span></span>
    </div>
    <div class="bilah" role="img" aria-label="${lolos(k.nama)} terpakai ${p} persen"><span class="${kelas}" style="width:${Math.min(100, p)}%"></span></div>
    <div style="display:flex; justify-content:space-between; margin-top:4px;">
      <span class="sisa">${teksSisa}</span>
      <span class="persen">${lencanaPersen(p)}</span>
    </div>
  </div>`;
}

function kartuTujuan(g) {
  const p = persen(g.terkumpul, g.target);
  return `
  <article class="kartu">
    <h3>${lolos(g.nama)}</h3>
    <p class="besar angka">${fmtIDR(g.terkumpul)} <span class="muted" style="font-size:.9rem; font-weight:400;">dari ${fmtIDR(g.target)}</span></p>
    <div class="bilah"><span style="width:${Math.min(100, p)}%"></span></div>
    <p class="muted">${p}% tercapai · kurang ${fmtIDR(g.target - g.terkumpul)}</p>
    <p>${lolos(g.catatan)}</p>
    <form class="form-sumbang" data-form-tujuan="${g.id}">
      <label class="muted" for="sumbang-${g.id}" style="position:absolute; left:-9999px;">Tambah tabungan ${lolos(g.nama)}</label>
      <input id="sumbang-${g.id}" name="jumlah" type="number" min="1000" step="1000" value="100000" required>
      <button class="tombol kecil" type="submit">Tambah</button>
    </form>
  </article>`;
}

export function renderBeranda(state) {
  const masuk = totalPemasukan(state);
  const keluar = totalPengeluaran(state);
  const sisa = masuk - keluar;
  const pakai = terpakaiPerKategori(state);
  const belumLunas = state.tagihan.filter((b) => !b.lunas);
  const terakhir = [...state.transaksi]
    .sort((a, b) => (a.tanggal < b.tanggal ? 1 : -1))
    .slice(0, 5);
  const bagian = state.kategori.map((k) => ({
    nama: k.nama, warna: WARNA_KATEGORI[k.id] || "#888", nilai: pakai[k.id],
  }));
  const persenTabung = Math.round((sisa / masuk) * 100);

  return `
<h1>Selamat datang, Keluarga Santoso</h1>
<p class="muted">Ringkasan anggaran ${BULAN} · hari ini ${HARI_INI}. Semua angka dihitung dari transaksi yang dicatat di bawah.</p>

<section class="ringkasan" aria-label="Ringkasan bulan ini">
  <div class="kartu"><p class="label">Pemasukan</p><p class="nilai angka teks-hijau">${fmtIDR(masuk)}</p><p class="catatan">4 sumber · gaji, katering, bunga, lain-lain</p></div>
  <div class="kartu"><p class="label">Pengeluaran</p><p class="nilai angka">${fmtIDR(keluar)}</p><p class="catatan">${state.transaksi.length} transaksi tercatat</p></div>
  <div class="kartu"><p class="label">Sisa bulan ini</p><p class="nilai angka teks-terakota">${fmtIDR(sisa)}</p><p class="catatan">${persenTabung}% dari pemasukan belum terpakai</p></div>
  <div class="kartu"><p class="label">Tagihan belum lunas</p><p class="nilai kecil angka">${belumLunas.length} tagihan</p><p class="catatan">${belumLunas.map((b) => `${lolos(b.nama)} ${fmtIDR(b.jumlah)}`).join(" · ") || "Semua lunas."}</p></div>
</section>

<div class="kisi kisi-2">
  <section class="kartu">
    <h2>Anggaran per kategori</h2>
    <p class="muted">Enam dari sembilan kategori sudah terpakai di atas 90% — wajar di akhir bulan, tapi transport dan makan di luar perlu dijaga.</p>
    ${state.kategori.map((k) => barisAnggaran(state, k, pakai[k.id])).join("")}
    <div class="baris-tombol"><a class="tombol sekunder" href="#/anggaran">Ubah anggaran →</a></div>
  </section>

  <div class="kisi" style="align-content:start;">
    <section class="kartu">
      <h2>Ke mana uang pergi?</h2>
      <div class="grafik">
        ${donutSVG(bagian, keluar)}
        <ul class="legenda">
          ${bagian.map((b) => `<li><span class="titik" style="background:${b.warna}"></span>${lolos(b.nama)} — <strong class="angka">${fmtIDR(b.nilai)}</strong></li>`).join("")}
        </ul>
      </div>
    </section>
    <section class="kartu">
      <h2>Tujuan menabung</h2>
      ${state.tujuan.map((g) => {
        const p = persen(g.terkumpul, g.target);
        return `<p style="margin:.5rem 0 .2rem;"><strong>${lolos(g.nama)}</strong> — <span class="angka">${fmtIDR(g.terkumpul)}</span> dari ${fmtIDR(g.target)} (${p}%)</p>
        <div class="bilah"><span style="width:${Math.min(100, p)}%"></span></div>`;
      }).join("")}
      <div class="baris-tombol"><a class="tombol sekunder" href="#/tujuan">Lihat tujuan →</a></div>
    </section>
  </div>
</div>

<section class="kartu" style="margin-top:16px;">
  <h2>Transaksi terakhir</h2>
  <div class="tabel-wrap"><table>
    <thead><tr><th>Tanggal</th><th>Uraian</th><th>Kategori</th><th class="angka">Jumlah</th></tr></thead>
    <tbody>
      ${terakhir.map((t) => `<tr><td>${fmtTanggal(t.tanggal)}</td><td>${lolos(t.uraian)}</td><td>${lolos(namaKategori(state, t.kategori))}</td><td class="angka">${fmtIDR(t.jumlah)}</td></tr>`).join("")}
    </tbody>
  </table></div>
  <div class="baris-tombol"><a class="tombol sekunder" href="#/transaksi">Semua transaksi →</a></div>
</section>`;
}

export function renderTransaksi(state, ui) {
  const daftar = [...state.transaksi]
    .filter((t) => !ui.kategori || t.kategori === ui.kategori)
    .sort((a, b) => {
      if (ui.urut === "terbesar") return b.jumlah - a.jumlah;
      if (ui.urut === "terlama") return a.tanggal < b.tanggal ? -1 : 1;
      return a.tanggal < b.tanggal ? 1 : -1;
    });
  const total = daftar.reduce((s, t) => s + t.jumlah, 0);
  return `
<h1>Transaksi — ${BULAN}</h1>
<p class="muted">Semua pengeluaran keluarga, ${state.transaksi.length} transaksi. Tambah transaksi baru di bawah: angka di beranda, anggaran, dan laporan ikut berubah.</p>

<section class="kartu" style="margin-bottom:16px;">
  <h2>Catat pengeluaran baru</h2>
  ${ui.pesan ? `<p class="pesan-ok">${lolos(ui.pesan)}</p>` : ""}
  <form id="form-transaksi" data-form-transaksi>
    <div class="form-baris">
      <div><label for="f-tanggal">Tanggal</label><input id="f-tanggal" name="tanggal" type="date" value="2026-11-27" required></div>
      <div><label for="f-jumlah">Jumlah (Rp)</label><input id="f-jumlah" name="jumlah" type="number" min="1000" step="500" placeholder="mis. 75000" required></div>
    </div>
    <div class="form-baris">
      <div><label for="f-kategori">Kategori</label>
        <select id="f-kategori" name="kategori">${state.kategori.map((k) => `<option value="${k.id}">${lolos(k.nama)}</option>`).join("")}</select></div>
      <div><label for="f-uraian">Uraian</label><input id="f-uraian" name="uraian" type="text" maxlength="80" placeholder="mis. Belanja pasar pagi" required></div>
    </div>
    <div class="baris-tombol"><button class="tombol" type="submit">Simpan transaksi</button></div>
  </form>
</section>

<section class="kartu">
  <div class="toolbar">
    <div class="lapangan"><label for="filter-kategori">Kategori</label>
      <select id="filter-kategori" data-filter="kategori">
        <option value="">Semua kategori</option>
        ${state.kategori.map((k) => `<option value="${k.id}" ${ui.kategori === k.id ? "selected" : ""}>${lolos(k.nama)}</option>`).join("")}
      </select></div>
    <div class="lapangan"><label for="filter-urut">Urutkan</label>
      <select id="filter-urut" data-filter="urut">
        <option value="terbaru" ${ui.urut === "terbaru" ? "selected" : ""}>Paling baru dulu</option>
        <option value="terlama" ${ui.urut === "terlama" ? "selected" : ""}>Paling lama dulu</option>
        <option value="terbesar" ${ui.urut === "terbesar" ? "selected" : ""}>Jumlah terbesar dulu</option>
      </select></div>
  </div>
  <div class="tabel-wrap"><table>
    <thead><tr><th>Tanggal</th><th>Uraian</th><th>Kategori</th><th class="angka">Jumlah</th></tr></thead>
    <tbody>
      ${daftar.map((t) => `<tr><td>${fmtTanggal(t.tanggal)}</td><td>${lolos(t.uraian)}</td><td>${lolos(namaKategori(state, t.kategori))}</td><td class="angka">${fmtIDR(t.jumlah)}</td></tr>`).join("") || `<tr><td colspan="4">Tidak ada transaksi pada filter ini.</td></tr>`}
    </tbody>
    <tfoot><tr class="total"><td colspan="3">Total tampil</td><td class="angka">${fmtIDR(total)}</td></tr></tfoot>
  </table></div>
</section>`;
}

export function renderAnggaran(state, ui) {
  const pakai = terpakaiPerKategori(state);
  const totalAnggaran = state.kategori.reduce((s, k) => s + k.anggaran, 0);
  const totalPakai = totalPengeluaran(state);
  return `
<h1>Anggaran — ${BULAN}</h1>
<p class="muted">Anggaran keluarga disusun di awal bulan dari gaji dan penghasilan katering. Ubah angkanya bila kebutuhan berubah — bilah dan sisa langsung menyesuaikan.</p>
${ui.pesan ? `<p class="pesan-ok">${lolos(ui.pesan)}</p>` : ""}
<section class="kartu" style="margin-bottom:16px;">
  <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
    <p style="margin:0;"><strong>Total anggaran:</strong> <span class="angka">${fmtIDR(totalAnggaran)}</span></p>
    <p style="margin:0;"><strong>Terpakai:</strong> <span class="angka">${fmtIDR(totalPakai)}</span> · <strong>Sisa anggaran:</strong> <span class="angka teks-hijau">${fmtIDR(totalAnggaran - totalPakai)}</span></p>
  </div>
</section>
<section class="kartu">
  ${state.kategori.map((k) => {
    const p = persen(pakai[k.id], k.anggaran);
    const kelas = p > 100 ? "lewat" : p >= 90 ? "awas" : "";
    return `
  <div class="baris-anggaran">
    <div class="kepala">
      <span class="nama">${lolos(k.nama)}</span>
      <span class="angka">${fmtIDR(pakai[k.id])} dari ${fmtIDR(k.anggaran)} · ${lencanaPersen(p)}</span>
    </div>
    <div class="bilah"><span class="${kelas}" style="width:${Math.min(100, p)}%"></span></div>
    <form class="form-sumbang" data-form-anggaran="${k.id}" style="display:flex; gap:8px; margin-top:10px;">
      <label for="anggaran-${k.id}" style="position:absolute; left:-9999px;">Anggaran baru ${lolos(k.nama)}</label>
      <input id="anggaran-${k.id}" name="anggaran" type="number" min="0" step="50000" value="${k.anggaran}" required>
      <button class="tombol kecil sekunder" type="submit">Simpan anggaran</button>
    </form>
  </div>`;
  }).join("")}
</section>
<section class="kartu" style="margin-top:16px;">
  <h2>Cara keluarga ini menyusun anggaran</h2>
  <p>Setiap awal bulan, Budi dan Sari duduk bersama dan membagi gaji Rp 12.000.000 dan penghasilan katering ke sembilan amplop — satu amplop per kategori. Cicilan rumah dan SPP dibayar dulu di minggu pertama, sisanya mengikuti. Bila satu amplop habis sebelum waktunya, uang diambil dari amplop lain-lain, bukan dari tabungan.</p>
</section>`;
}

export function renderTujuan(state, ui) {
  const totalTerkumpul = state.tujuan.reduce((s, g) => s + g.terkumpul, 0);
  const totalTarget = state.tujuan.reduce((s, g) => s + g.target, 0);
  return `
<h1>Tujuan Menabung</h1>
<p class="muted">Tiga hal yang sedang ditabung keluarga ini. Total terkumpul <strong class="angka">${fmtIDR(totalTerkumpul)}</strong> dari target <strong class="angka">${fmtIDR(totalTarget)}</strong> (${persen(totalTerkumpul, totalTarget)}%).</p>
${ui.pesan ? `<p class="pesan-ok">${lolos(ui.pesan)}</p>` : ""}
<div class="tujuan">
  ${state.tujuan.map(kartuTujuan).join("")}
</div>
<section class="kartu" style="margin-top:16px;">
  <h2>Aturan menabung keluarga</h2>
  <p>Setiap tanggal 1, begitu gaji masuk, Rp 2.500.000 langsung dipindah ke rekening tabungan sebelum belanja apa pun — prinsip "bayar diri sendiri dulu". Sisa anggaran bulan ini (Rp 4.068.000) rencananya masuk ke dana darurat, supaya target Rp 25.000.000 tercapai tiga bulan lebih cepat.</p>
</section>`;
}

export function renderTagihan(state, ui) {
  const lunas = state.tagihan.filter((b) => b.lunas);
  const belum = state.tagihan.filter((b) => !b.lunas);
  const totalTagihan = state.tagihan.reduce((s, b) => s + b.jumlah, 0);
  return `
<h1>Tagihan Rutin — ${BULAN}</h1>
<p class="muted">${lunas.length} dari ${state.tagihan.length} tagihan sudah lunas · total tagihan bulan ini <strong class="angka">${fmtIDR(totalTagihan)}</strong>.</p>
${ui.pesan ? `<p class="pesan-ok">${lolos(ui.pesan)}</p>` : ""}
<section class="kartu">
  ${state.tagihan.map((b) => `
  <div class="tagihan-baris">
    <div>
      <strong>${lolos(b.nama)}</strong><br>
      <span class="muted">Jatuh tempo ${fmtTanggal(b.jatuhTempo)} · <span class="angka">${fmtIDR(b.jumlah)}</span></span>
    </div>
    <div style="display:flex; gap:10px; align-items:center;">
      ${b.lunas
        ? `<span class="lencana ok">Lunas</span>`
        : `<span class="lencana belum">Belum bayar</span>
           <button class="tombol kecil" type="button" data-action="lunas" data-id="${b.id}">Tandai lunas</button>`}
    </div>
  </div>`).join("")}
</section>
<section class="kartu" style="margin-top:16px;">
  <h2>Supaya tidak ada yang terlewat</h2>
  <p>Semua tagihan dijadwalkan autodebet dari rekening gaji, kecuali iuran RT yang dibayar tunai ke Pak RT tiap tanggal 28. Tagihan yang jatuh tempo besok — <strong>Iuran RT Rp 50.000</strong> — masih menunggu.</p>
</section>`;
}

export function renderLaporan(state) {
  const keluar = totalPengeluaran(state);
  const masuk = totalPemasukan(state);
  const pakai = terpakaiPerKategori(state);
  const bagian = state.kategori.map((k) => ({
    nama: k.nama, warna: WARNA_KATEGORI[k.id] || "#888", nilai: pakai[k.id],
  }));
  const okt = RIWAYAT_BULANAN.find((r) => r.bulan === "Okt");
  const selisih = okt.pengeluaran - keluar;
  const sisaKesehatan = state.kategori.find((k) => k.id === "kesehatan").anggaran - pakai.kesehatan;
  const terbesar = [...state.kategori].sort((a, b) => pakai[b.id] - pakai[a.id])[0];
  return `
<h1>Laporan — ${BULAN}</h1>
<p class="muted">Bulan ini keluarga membelanjakan <strong class="angka">${fmtIDR(keluar)}</strong> dari pemasukan <strong class="angka">${fmtIDR(masuk)}</strong>; sisa <strong class="angka teks-terakota">${fmtIDR(masuk - keluar)}</strong>.</p>

<div class="kisi kisi-2">
  <section class="kartu">
    <h2>Pengeluaran lima bulan terakhir</h2>
    ${batangBulananHTML(RIWAYAT_BULANAN)}
    <p class="muted">November turun ${fmtIDR(selisih)} dari Oktober, setelah Oktober menjadi bulan paling boros tahun ini.</p>
  </section>
  <section class="kartu">
    <h2>Porsi tiap kategori</h2>
    <div class="grafik">
      ${donutSVG(bagian, keluar)}
      <ul class="legenda">
        ${bagian.map((b) => `<li><span class="titik" style="background:${b.warna}"></span>${lolos(b.nama)} — <strong class="angka">${persen(b.nilai, keluar)}%</strong></li>`).join("")}
      </ul>
    </div>
  </section>
</div>

<section class="kartu" style="margin-top:16px;">
  <h2>Per kategori, lengkap</h2>
  <div class="tabel-wrap"><table>
    <thead><tr><th>Kategori</th><th class="angka">Anggaran</th><th class="angka">Terpakai</th><th class="angka">Sisa</th><th class="angka">% dari belanja</th></tr></thead>
    <tbody>
      ${state.kategori.map((k) => `<tr><td>${lolos(k.nama)}</td><td class="angka">${fmtIDR(k.anggaran)}</td><td class="angka">${fmtIDR(pakai[k.id])}</td><td class="angka">${fmtIDR(k.anggaran - pakai[k.id])}</td><td class="angka">${persen(pakai[k.id], keluar)}%</td></tr>`).join("")}
    </tbody>
    <tfoot><tr class="total"><td>Total</td><td class="angka">${fmtIDR(state.kategori.reduce((s, k) => s + k.anggaran, 0))}</td><td class="angka">${fmtIDR(keluar)}</td><td class="angka">${fmtIDR(state.kategori.reduce((s, k) => s + k.anggaran, 0) - keluar)}</td><td class="angka">100%</td></tr></tfoot>
  </table></div>
</section>

<section class="kartu" style="margin-top:16px;">
  <h2>Empat hal yang terlihat dari angka bulan ini</h2>
  <ol>
    <li><strong>Belanja lebih hemat dari Oktober.</strong> Pengeluaran turun ${fmtIDR(selisih)} (−${persen(selisih, okt.pengeluaran)}%), terutama karena belanja dapur kembali normal setelah hajatan keluarga bulan lalu.</li>
    <li><strong>Kategori terbesar adalah ${lolos(terbesar.nama.toLowerCase())}.</strong> ${fmtIDR(pakai[terbesar.id])} atau ${persen(pakai[terbesar.id], keluar)}% dari semua belanja — wajar, ini cicilan rumah yang besarnya tetap tiap bulan.</li>
    <li><strong>Kesehatan baru terpakai ${persen(pakai.kesehatan, state.kategori.find((k) => k.id === "kesehatan").anggaran)}%.</strong> Sisa ${fmtIDR(sisaKesehatan)} bisa dialihkan ke dana darurat tanpa mengganggu apa pun.</li>
    <li><strong>Transport hampir menyentuh batas (95%).</strong> Bensin naik karena Budi tiga kali mengantar Dimas latihan basket ke luar kota. Bulan depan, anggaran transport naik Rp 100.000 dan makan di luar turun Rp 100.000.</li>
  </ol>
</section>`;
}

export function renderSimulasi(state) {
  const tetap = state.kategori.filter((k) => !["dapur", "makan", "transport", "hiburan"].includes(k.id));
  const bisaDiubah = state.kategori.filter((k) => ["dapur", "makan", "transport", "hiburan"].includes(k.id));
  const tetapTotal = tetap.reduce((s, k) => s + k.anggaran, 0);
  const masuk = totalPemasukan(state);
  return `
<h1>Simulasi Anggaran</h1>
<p class="muted">Geser anggaran empat kategori yang paling mudah diubah, dan lihat langsung berapa sisa uang keluarga di akhir bulan. Kategori lain (cicilan, SPP, listrik, kesehatan, lain-lain) dianggap tetap sebesar ${fmtIDR(tetapTotal)}.</p>

<div class="kisi kisi-2">
  <section class="kartu">
    <h2>Geser anggarannya</h2>
    ${bisaDiubah.map((k) => `
    <div class="slider-baris">
      <div class="kepala"><span><strong>${lolos(k.nama)}</strong></span><span class="angka" id="nilai-${k.id}">${fmtIDR(k.anggaran)}</span></div>
      <input type="range" min="0" max="${k.anggaran * 2}" step="50000" value="${k.anggaran}" data-sim="${k.id}" aria-label="Simulasi anggaran ${lolos(k.nama)}">
      <p class="muted" style="margin:2px 0 0;">Terpakai bulan ini: ${fmtIDR(terpakaiPerKategori(state)[k.id])}</p>
    </div>`).join("")}
    <p class="muted">Simulasi ini tidak mengubah anggaran sungguhan — untuk mengubahnya, buka halaman <a href="#/anggaran">Anggaran</a>.</p>
  </section>
  <section class="hasil-simulasi" aria-live="polite">
    <h2 style="color:#fff;">Hasil simulasi</h2>
    <p>Total pengeluaran baru</p>
    <p class="nilai angka" id="sim-keluar">—</p>
    <p>Sisa uang di akhir bulan</p>
    <p class="nilai angka" id="sim-sisa">—</p>
    <p id="sim-pesan">—</p>
    <p class="muted" style="color:#dcebe0;">Pemasukan tetap ${fmtIDR(masuk)}.</p>
  </section>
</div>`;
}
