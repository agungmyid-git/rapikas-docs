---
title: Membatalkan
description: Kenapa transaksi yang sudah diposting tidak bisa diubah, cara membatalkannya, dan urutan pembatalan yang benar.
---

Transaksi yang sudah diposting **tidak bisa diubah**. Yang bisa dilakukan
hanyalah membatalkannya, lalu mencatat ulang dengan benar.

## Kenapa tidak bisa diubah saja

Pembukuan yang bisa disunting diam-diam tidak ada gunanya sebagai bukti.

Kalau angka bulan lalu bisa berubah tanpa jejak, laporan yang sudah kamu
serahkan ke bank tidak lagi cocok dengan yang ada di sistem — dan tidak ada
cara menjelaskan kenapa. Pembatalan meninggalkan jejak: transaksi asal tetap
ada, pembatalannya tercatat, alasannya tertulis.

## Siapa yang bisa membatalkan

Hanya **admin** dan **akuntan**. Kasir bisa mencatat tapi tidak bisa
membatalkan.

Pembagian ini disengaja. Orang yang memegang uang sebaiknya tidak sekaligus
bisa menghapus jejak pencatatannya.

## Cara membatalkan

1. Buka transaksinya
2. Pilih **Batalkan**
3. **Tulis alasannya** — pembatalan tanpa alasan ditolak
4. Konfirmasi

Yang terjadi:

- Jurnal asal **dibalik**, sehingga pengaruhnya pada saldo hilang
- Stok, piutang, dan utang **kembali** seperti sebelum transaksi itu
- Transaksi asal **tetap terlihat** dengan status dibatalkan, beserta alasannya
- Pembatalannya **tercatat** di jejak aktivitas

Sesudah itu, catat ulang transaksinya dengan benar.

## Yang tidak bisa dibatalkan

| Keadaan | Jalan keluarnya |
|---|---|
| **Periodenya sudah ditutup** | Buka kembali periodenya dulu, dengan alasan tertulis |
| **Sudah direkonsiliasi dengan rekening koran** | Buka kembali rekonsiliasinya dulu |
| **Faktur yang sudah dibayar** | Batalkan pembayarannya dulu |
| **Pembelian yang barangnya sudah terjual** | Tidak bisa — pakai retur atau jurnal koreksi |

## Urutan yang benar

Karena transaksi saling terkait, pembatalan harus mundur dari yang paling
akhir.

Contoh — faktur penjualan kredit yang sudah dilunasi ternyata salah harga:

1. Batalkan **pembayarannya** — piutang kembali bersisa
2. Batalkan **fakturnya** — stok kembali, piutang hilang
3. Buat **faktur baru** dengan harga yang benar
4. Catat ulang **pembayarannya**

RapiKas menolak kalau urutannya dilompati — misalnya membatalkan faktur yang
pembayarannya masih tercatat.

## Membatalkan atau retur?

Kalau barangnya **benar-benar dikembalikan**, itu bukan kekeliruan pencatatan —
itu peristiwa baru. Pakai [Retur](/transaksi/retur/), bukan pembatalan.

Pembatalan untuk menyatakan bahwa **pencatatannya keliru sejak awal**.
