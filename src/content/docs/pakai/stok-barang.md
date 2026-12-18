---
title: Stok barang
description: Kartu stok, harga pokok rata-rata bergerak, dan apa yang harus dilakukan saat stok tidak cocok.
---

Kalau usahamu berdagang, stok adalah bagian yang paling mudah melenceng — dan
paling cepat ketahuan saat opname.

## Kartu stok

Tiap barang punya **kartu stok**: daftar berurutan setiap kali barang itu masuk
dan keluar, lengkap dengan saldo dan harga rata-rata sesudah tiap baris.

Buka lewat **Barang › pilih barang › Kartu stok**. Di sanalah jawabannya kalau
kamu bertanya "kenapa harga pokoknya segini?".

## Harga pokok rata-rata bergerak

RapiKas memakai **rata-rata bergerak**, bukan FIFO atau LIFO.

Contohnya: kamu punya 10 kg mangga seharga Rp20.000/kg, lalu kulakan 10 kg lagi
seharga Rp24.000/kg. Rata-ratanya kini Rp22.000/kg, dan penjualan berikutnya
memakai angka itu — bukan Rp20.000 (FIFO) dan bukan Rp24.000 (LIFO).

Sifatnya **berurutan**: harga pokok satu penjualan bergantung pada saldo tepat
sebelumnya. Karena itu urutan tanggal pencatatan berpengaruh pada angkanya.

## Kalau stok tidak cocok saat opname

Jangan mengubah angka stok langsung. Catat selisihnya sebagai penyesuaian lewat
**Kas & Bank › Kas keluar** dengan akun beban yang sesuai, atau lewat **Jurnal**
kalau kamu paham akuntansinya — supaya selisihnya terlihat sebagai kerugian
yang punya sebab, bukan angka yang berubah sendiri.

## Kalau angka stok terlihat janggal

Kolom stok dan nilai persediaan pada daftar barang sebenarnya hanyalah
**salinan baris terakhir kartu stok**. Acuannya selalu kartu stok.

Kalau keduanya terlihat berselisih — biasanya sesudah pembatalan transaksi lama
— pengelola sistem bisa menyusunnya ulang dari awal:

```bash
php artisan rapikas:hitung-ulang-stok
```

Perintah itu membaca seluruh kartu stok dari nol dan memperbaiki salinannya.
Tidak ada data yang hilang.
