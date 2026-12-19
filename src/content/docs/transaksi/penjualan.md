---
title: Penjualan
description: Membuat faktur penjualan tunai dan kredit, diskon, PPN, mencetak faktur, dan apa yang terjadi di belakang layar.
---

Buka **Sehari-hari › Penjualan › Faktur baru**.

## Membuat faktur

1. **Tanggal** — tanggal transaksi terjadi, bukan tanggal kamu mencatatnya
2. **Pelanggan** — wajib untuk penjualan kredit; boleh kosong untuk tunai
3. **Cara bayar** — tunai atau kredit
4. **Jatuh tempo** — untuk kredit, kapan pelanggan harus melunasi
5. **Barang dan jasa** — pilih, isi jumlah; harganya terisi dari daftar barang
   dan bisa diubah
6. **Diskon faktur** dan **ongkos kirim ditagihkan** bila ada
7. **Simpan sebagai draf**, atau langsung **Posting**

### Isi dari foto nota

Kalau penjualannya sudah tertulis di kertas — nota tulisan, pesanan dari
pelanggan, atau struk kasir — potret saja di kotak **Isi dari foto nota** di
atas formulir. Cara kerjanya sama dengan
[di formulir pembelian](/transaksi/pembelian/#isi-dari-foto-nota):

- **Tanggal**, **no. pesanan**, dan **baris barangnya** (nama, jumlah, harga)
  terisi. Barang yang namanya cocok dengan daftarmu langsung terpilih.
- **Pelanggan** ikut terpilih bila namanya tertulis di nota dan sudah ada di
  [kontak](/siap/barang-kontak/). Baris bebas lalu diberi akun pendapatan yang
  terakhir dipakai untuk pelanggan itu.
- Semua yang terisi otomatis ditandai **kuning**. Periksa dulu — terutama
  harganya, karena harga di nota bisa berbeda dengan harga jual di daftar
  barang — lalu simpan. Fotonya ikut menjadi lampiran faktur.

## Tunai atau kredit

**Tunai** — pilih tempat uang yang menerima uangnya. Saat diposting, saldo
tempat uang itu bertambah.

**Kredit** — uangnya belum diterima. Saat diposting, muncul **piutang** atas
nama pelanggan itu. Tempat uangmu belum berubah.

:::caution[Penjualan kredit wajib menyebut pelanggan]
Faktur kredit tanpa pelanggan ditolak. Piutang yang tidak tercatat atas nama
siapa pun adalah piutang yang tidak akan pernah tertagih.
:::

Saat pelanggan melunasi, cara tercepat lewat kotak **Catat pembayaran** di
halaman faktur itu sendiri — kotak itu muncul selama faktur kredit masih
bersisa. Untuk pelunasan yang mencakup beberapa faktur sekaligus, pakai menu
[Pembayaran](/transaksi/pembayaran/).

## Stok tidak boleh minus

**Penjualan yang melebihi stok ditolak.** Kalau RapiKas mencatat stok mangga
tinggal 5 kg, faktur 8 kg tidak bisa diposting.

Kalau kenyataannya barangnya memang ada, berarti ada kulakan yang belum
dicatat. Catat dulu pembeliannya, baru posting penjualannya. Jangan
menyesuaikan stok hanya supaya faktur bisa lewat — harga pokoknya akan salah.

## Diskon dan ongkos kirim

**Diskon faktur** dibukukan terpisah sebagai Potongan Penjualan, bukan
mengurangi angka Penjualan secara diam-diam.

Di Laba Rugi kamu akan melihat penjualan kotor dan potongannya berdampingan.
Itu berguna: kalau potonganmu terus membesar, laporan akan menunjukkannya.

**Ongkos kirim ditagihkan** adalah ongkos yang kamu bebankan ke pelanggan di
atas harga barang. Ia menambah tagihan, tetapi tidak dihitung sebagai harga
jual barang.

## PPN

Kalau usahamu sudah dikukuhkan sebagai PKP, PPN ditambahkan otomatis ke setiap
faktur. Kalau belum, tidak ada PPN sama sekali. Lihat
[PPN dan PKP](/pajak/ppn/).

## Yang terjadi saat diposting

Untuk penjualan tunai satu karung beras seharga Rp350.000, dengan harga pokok
Rp300.000:

| Akun | Debit | Kredit |
|---|---:|---:|
| Kas | 350.000 | |
| Penjualan | | 350.000 |
| Harga Pokok Penjualan | 300.000 | |
| Persediaan Barang Dagang | | 300.000 |

Dua pasang jurnal sekaligus: satu mencatat uangnya, satu mencatat barangnya
yang keluar. Kamu tidak perlu menulis satu pun — cukup memilih barang dan
menekan Posting.

**Jasa tidak membentuk harga pokok.** Faktur yang hanya berisi jasa cuma
menghasilkan pasangan pertama.

## Mencetak faktur

Halaman faktur yang sudah diposting punya tombol **Cetak**. Hasilnya membawa
logo, nama, dan alamat usahamu — siap diberikan ke pelanggan.

## Membatalkan faktur

Faktur yang sudah diposting tidak bisa diubah, hanya dibatalkan. Pembatalan
mengembalikan stok dan membalik jurnalnya.

**Faktur yang sudah dibayar tidak bisa dibatalkan.** Batalkan pembayarannya
dulu, baru fakturnya. Lihat [Membatalkan](/transaksi/membatalkan/).

Kalau yang terjadi adalah barang dikembalikan sebagian, jangan membatalkan —
pakai [Retur](/transaksi/retur/).
