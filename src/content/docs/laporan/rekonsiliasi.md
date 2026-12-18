---
title: Rekonsiliasi bank
description: Mencocokkan catatan RapiKas dengan rekening koran bank setiap bulan, termasuk menangani setoran dalam perjalanan dan biaya bank.
---

Rekonsiliasi adalah mencocokkan catatanmu dengan rekening koran dari bank.
Kalau keduanya cocok, kamu tahu pembukuan bankmu benar. Kalau tidak, kamu tahu
persis di mana bedanya.

Buka **Tiap Bulan › Rekonsiliasi Bank**. Menu ini terlihat oleh **admin** dan
**akuntan**.

## Kenapa perlu

Saldo bank di RapiKas dan di rekening koran hampir tidak pernah sama persis
pada akhir bulan, meski tidak ada yang salah:

- Setoran yang kamu catat tanggal 31 baru dibukukan bank tanggal 2
- Bank memotong biaya admin yang belum kamu catat
- Bank memberi bunga yang belum kamu catat

Rekonsiliasi memisahkan **beda waktu yang wajar** dari **kekeliruan nyata**.

## Memulai

1. Siapkan **rekening koran** bulan itu
2. **Mulai rekonsiliasi**, lalu isi:
   - **Tempat uang** — rekening bank yang dicocokkan
   - **Tanggal** — tanggal saldo terakhir di rekening koran
   - **Saldo menurut koran** — angka saldo akhir di rekening koran
3. RapiKas menampilkan seluruh mutasi tempat uang itu yang belum tuntas
   sampai tanggal tersebut

## Mencocokkan

Untuk setiap baris di rekening koran, **centang** mutasi yang sama di
RapiKas.

Mutasi yang ada di RapiKas tapi **belum muncul** di rekening koran dibiarkan
tidak dicentang. Mereka diperlakukan sebagai beda waktu:

| Mutasi belum dicentang | Pengaruhnya |
|---|---|
| **Setoran dalam perjalanan** — kamu sudah setor, bank belum membukukan | Mengurangi saldo menurut koran yang diharapkan |
| **Pembayaran belum dipotong bank** — kamu sudah bayar, bank belum memotong | Menambah saldo menurut koran yang diharapkan |

Kalau semua cocok, **selisihnya nol**.

## Kalau masih ada selisih

Selisih yang tersisa hampir selalu mutasi yang **ada di rekening koran tapi
belum kamu catat**: biaya admin, bunga, potongan pajak bunga, transfer masuk
yang belum ketahuan asalnya.

1. Simpan rekonsiliasinya sebagai **draf**
2. Catat mutasi yang terlewat itu lewat [Kas & Bank](/transaksi/kas/)
3. Kembali ke rekonsiliasi — mutasi baru itu muncul, centang
4. Selisihnya hilang

Jangan menutup selisih dengan mencatat angka sembarang. Selisih yang tidak bisa
dijelaskan adalah tanda ada yang benar-benar keliru.

## Menyelesaikan

Begitu selisihnya nol, **Selesaikan**. Yang terjadi:

- Mutasi yang dicentang **terkunci**. Jurnal yang sudah direkonsiliasi tidak
  bisa dibatalkan lagi — angkanya sudah terbukti cocok dengan bank
- Mutasi itu **tidak muncul lagi** di rekonsiliasi bulan berikutnya
- Rekonsiliasi yang selesai **tidak bisa diubah lagi**

## Aturan yang dijaga

- **Satu rekonsiliasi berjalan per tempat uang.** Selesaikan atau hapus yang
  lama sebelum memulai yang baru
- **Tanggal yang sudah terlewati tidak bisa direkonsiliasi lagi** — mulailah
  dari bulan sesudah rekonsiliasi terakhir
- **Mutasi sesudah tanggal koran tidak ikut dicocokkan** — mutasi tanggal 3
  bulan depan tidak muncul di rekonsiliasi akhir bulan ini
- **Menghapus draf melepaskan seluruh centangnya**

## Membuka kembali

Kalau ternyata ada transaksi yang terkunci rekonsiliasi dan harus dibatalkan,
rekonsiliasinya bisa **dibuka kembali**. Membuka kembali melepaskan kuncinya, dan
**wajib disertai alasan** yang tercatat di jejak aktivitas.

## Urutannya dengan tutup bulan

Rekonsiliasi **lebih dulu**, baru [tutup bulan](/tutup/periode/). Selisih yang
ketahuan sesudah periode ditutup jauh lebih merepotkan untuk dibetulkan.
