# Anggaran Rumah v2 — situs anggaran rumah tangga yang benar-benar jalan

Situs anggaran untuk satu keluarga (Keluarga Rahma, Gorontalo): dasbor
dengan donat belanja + tren 6 bulan + temuan + tagihan, kalkulator 50/30/20
dengan perbandingan rencana, buku kas 31 transaksi (tambah, saring, hapus),
4 tujuan menabung, tagihan ber-tanggal, aturan rumah, dan panduan dengan
sumber. Semua angka dihitung dari pembukuan contoh di situs — tidak ada
angka tempelan. Berjalan offline, tanpa akun, tanpa permintaan jaringan.

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/putri43/best-household-budget-site-20261126-1457-v2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/putri43/best-household-budget-site-20261126-1457-v2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

## Menjalankan

```sh
python3 -m http.server --directory app 8080
# buka http://localhost:8080 — atau buka app/index.html langsung
```

Tujuh halaman lewat tautan di kepala situs: Dasbor, Kalkulator, Transaksi,
Tujuan, Tagihan, Aturan, Panduan. Dasbor menunjukkan donat belanja per
kategori, tren 6 bulan, temuan bulan ini (2 kategori over budget, tabungan
26,6% di atas target 20%), tagihan mendatang, dan belanja per orang.
Kalkulator membandingkan rencana keluarga dengan aturan 50/30/20; buku kas
menghitung ulang total setiap kali transaksi ditambah atau dihapus.

## Menyerahkan (program)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, pustaka standar saja) menyalin `app/` dan
`screenshots/` ke direktori keluaran dan menulis `dossier.json` dengan
pustaka `vendor/makefun-frontend.ts`.

## Data

Angka keluarga (pemasukan Rp 7.500.000, 31 transaksi Jun–Nov 2026, 4 tujuan
menabung) adalah contoh fiktif. November 2026: belanja Rp 5.505.000,
ditabung Rp 1.995.000 (26,6%). Panduan mengutip OJK (2024), BPS Susenas
2024, Bank Indonesia (2025), Bapanas (28 Nov 2026), dan Pemprov Gorontalo
(UMP 2025) — lihat halaman Panduan.
