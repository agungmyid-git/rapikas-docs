---
title: Pembelian
description: Mencatat kulakan barang dagang tunai dan kredit, ongkos angkut, diskon pemasok, dan pengaruhnya pada harga pokok.
---

Buka **Sehari-hari › Pembelian › Faktur baru**.

Pembelian di sini maksudnya **kulakan barang dagang**. Untuk biaya yang bukan
barang dagang — listrik, sewa, alat tulis — pakai
[Uang keluar](/transaksi/kas/), lebih singkat. Untuk peralatan dan kendaraan
usaha, pakai [Aset tetap](/stok/aset-tetap/).

## Membuat faktur pembelian

1. **Tanggal** — tanggal barang diterima
2. **Pemasok** — wajib untuk pembelian kredit
3. **No. nota pemasok** — nomor di nota aslinya, supaya mudah dicocokkan
4. **Cara bayar** — tunai atau kredit; untuk kredit isi juga **jatuh tempo**
5. **Barang** — pilih, isi jumlah dan harga belinya per satuan
6. **Ongkos angkut** dan **diskon dari pemasok** bila ada
7. **Posting**

Saat melunasi utangnya, pakai kotak **Bayar tagihan ini** di halaman faktur
pembelian, atau menu [Pembayaran](/transaksi/pembayaran/) untuk melunasi
beberapa faktur sekaligus.

Tempel foto nota aslinya sebagai [lampiran](/transaksi/lampiran/). Kalau
suatu hari ada yang mempertanyakan angkanya, buktinya menempel di tempat yang
sama.

### Isi dari foto nota

Di atas formulir pembelian ada kotak **Isi dari foto nota**, cara kerjanya
sama dengan [di formulir kas](/transaksi/kas/#isi-dari-foto-nota):

1. Tekan **Pilih / ambil foto** lalu potret nota atau faktur pemasok.
2. RapiKas mengisi **tanggal**, **no. nota pemasok**, **keterangan**, dan
   **baris barangnya** — nama, jumlah, dan harga per satuan. Bila jumlahnya
   tidak terbaca, total baris dipakai sebagai harga dengan jumlah 1.
3. Nama di nota yang cocok dengan [barang](/siap/barang-kontak/) di daftarmu
   langsung terpilih. Kalau nama toko cocok dengan salah satu kontak,
   **pemasok** ikut terpilih, dan baris yang bukan barang dagangan diberi akun
   yang terakhir kamu pakai untuk pemasok itu.
4. Baris dan isian yang terisi otomatis ditandai **kuning**. Periksa satu per
   satu, terutama jumlah dan harganya, lalu **Posting**. Fotonya ikut
   tersimpan sebagai lampiran.

Kalau formulir sudah ada isinya, baris dari foto **ditambahkan** di bawah,
bukan menimpa. Memilih foto lain mengganti baris dari foto sebelumnya yang
belum kamu ubah.

:::caution[Selalu periksa sebelum memposting]
Pembacaan tanpa AI paling andal untuk nota cetak yang rapi. Nota tulisan
tangan, foto miring, atau faktur dengan tabel rumit sering terbaca sebagian
saja — lengkapi atau betulkan barisnya sendiri.
:::

## Ongkos angkut dan diskon masuk ke harga pokok

Ongkos angkut **menambah** harga perolehan barang; diskon pemasok
**menguranginya**. Keduanya dibagi ke barang-barang di faktur itu, lalu ikut
masuk ke harga rata-ratanya.

Contoh: kulakan 100 kg mangga seharga Rp2.000.000, ongkos angkut Rp100.000.
Harga pokoknya Rp21.000/kg, bukan Rp20.000. Penjualan berikutnya memakai angka
yang benar itu, sehingga labamu tidak terlihat lebih besar dari kenyataannya.

## Harga rata-rata ikut berubah

Setiap kulakan dengan harga berbeda menggeser harga pokok rata-rata barang itu.
Kamu tidak perlu menghitungnya — lihat [Kartu stok](/stok/kartu-stok/).

## Membatalkan pembelian

Pembatalan mengeluarkan kembali barangnya dan menyusun ulang harga rata-ratanya
seolah pembelian itu tidak pernah terjadi.

**Pembelian tidak bisa dibatalkan kalau barangnya sudah terjual.** Membatalkan
sesudah barangnya laku akan membuat stok minus dan harga pokok penjualan yang
sudah tercatat menjadi tidak punya asal.

Kalau barangnya dikembalikan ke pemasok, pakai [Retur](/transaksi/retur/).
