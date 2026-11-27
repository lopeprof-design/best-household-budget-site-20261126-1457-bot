# best-household-budget-site-20261126-1457-bot

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/lopeprof-design/best-household-budget-site-20261126-1457-bot/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/lopeprof-design/best-household-budget-site-20261126-1457-bot/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

PundiRumah — situs anggaran rumah tangga Keluarga Santoso untuk November
2026, dibangun untuk bounty make.fun "Make the best household budget site".
Tujuh halaman yang semuanya bekerja: beranda dengan ringkasan dan anggaran
per kategori, transaksi yang bisa dicatat dan disaring, anggaran yang bisa
diubah, tiga tujuan menabung dengan setoran, tagihan rutin yang bisa ditandai
lunas, laporan lima bulan dengan grafik, dan simulasi anggaran dengan slider.

Angka-angkanya nyata dan konsisten: pemasukan Rp 18.750.000, pengeluaran
Rp 14.682.000 dari 35 transaksi, sisa Rp 4.068.000. Semua tersimpan di
localStorage peramban — situs ini statis, tanpa build step, tanpa permintaan
jaringan.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
