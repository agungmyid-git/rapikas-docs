---
title: Barang dan kontak
description: Mendaftarkan barang dagang, jasa, pelanggan, dan pemasok sebelum mencatat transaksi.
---

Dua daftar ini dipakai berulang kali saat mencatat penjualan dan pembelian.
Isi seperlunya di awal, lalu tambah sambil jalan.

## Barang & Jasa

Buka **Data › Barang & Jasa**.

### Barang dagang

Untuk apa pun yang kamu beli lalu jual kembali dan punya stok.

| Isian | Contoh | Keterangan |
|---|---|---|
| **Kode** | `MGA-001` | Singkat dan unik, untuk mencari cepat |
| **Nama** | Mangga Harum Manis | Tercetak di faktur |
| **Satuan** | kg | kg, pcs, dus, liter, dan seterusnya |
| **Harga jual** | 28.000 | Harga bawaan saat membuat faktur; bisa diubah per faktur |
| **Lacak stok** | ya | Barang dagang hampir selalu ya |

**Harga pokok tidak diisi di sini.** RapiKas menghitungnya sendiri dari harga
kulakanmu, memakai rata-rata bergerak. Lihat [Kartu stok](/stok/kartu-stok/).

#### Isi dari foto label

Di atas formulir barang ada kotak **Isi dari foto label**. Potret label harga
di rak, kemasan, atau daftar harga:

- **Nama**, **harga jual**, **barcode** (8 atau 12–13 digit), dan **satuan**
  (misalnya `/ sachet`, `per kg`) terisi. Nama toko di kepala label dilewati.
- Yang sudah terisi tidak ditimpa — harga jual hanya diisi bila masih nol.
- **Kode** tetap kamu isi sendiri.
- Fotonya tersimpan di halaman barang, di bagian **Foto dan dokumen barang**.
  Bagian ini juga bisa dipakai untuk foto produk, sertifikat halal, atau
  lembar spesifikasi. Menghapus barang ikut menghapus fotonya.

### Jasa

Untuk apa pun yang kamu jual tanpa stok — servis, potong rambut, konsultasi,
ongkos kirim.

Jasa tidak membentuk harga pokok penjualan dan tidak mengurangi persediaan.
Penjualannya langsung tercatat sebagai Pendapatan Jasa.

:::tip[Usaha jasa yang juga menjual barang]
Bengkel yang menjual oli dan memasangnya: daftarkan oli sebagai **barang** dan
ongkos pasang sebagai **jasa**. Dalam satu faktur keduanya bisa muncul
berdampingan, dan masing-masing tercatat ke akun yang benar.
:::

### Kalau barangnya banyak

Mulailah dengan barang yang paling sering terjual. Barang yang jarang laku bisa
ditambahkan saat pertama kali terjual atau dikulak — tidak ada keharusan
mendaftarkan semuanya di hari pertama.

## Pelanggan & Pemasok

Buka **Data › Pelanggan & Pemasok**.

### Siapa yang perlu didaftarkan

Hanya mereka yang **berutang padamu atau kamu berutang padanya**.

- Pelanggan yang membeli dengan tempo — perlu, supaya piutangnya tercatat atas
  namanya
- Pemasok tempatmu kulakan dengan utang — perlu, supaya utangnya terpantau
- Pembeli tunai yang datang sekali — **tidak perlu**

Penjualan tunai boleh dibuat tanpa memilih pelanggan sama sekali.

### Isiannya

Nama, jenis (pelanggan, pemasok, atau keduanya), nomor telepon, alamat. NPWP
diisi kalau kamu perlu menerbitkan atau menerima faktur pajak.

Satu kontak boleh sekaligus pelanggan dan pemasok — misalnya sesama pedagang
yang kadang membeli darimu dan kadang kamu beli darinya. Piutang dan utangnya
tetap terpisah.

### Melihat siapa berutang berapa

Halaman tiap kontak menampilkan seluruh faktur, pembayaran, dan sisa saldonya.
Untuk gambaran semua kontak sekaligus, buka **Laporan › Piutang & Utang**.
