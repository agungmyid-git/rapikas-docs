---
title: Membuat usaha
description: Mendaftar akun, membuat usaha pertama, dan memilih jenis serta bentuk badan dengan benar.
---

Satu akun RapiKas bisa memegang beberapa usaha. Tiap usaha punya pembukuannya
sendiri yang terpisah penuh dari usaha lain.

## Mendaftar

1. Buka [rapikas.web.id](https://rapikas.web.id) dan tekan **Daftar gratis** di
   kanan atas halaman muka (di HP: **Daftar**).
2. Isi nama, alamat surel, dan kata sandi.
3. Baca [Ketentuan Layanan](https://rapikas.web.id/ketentuan) dan
   [Kebijakan Privasi](https://rapikas.web.id/privasi), lalu centang
   persetujuannya. Pendaftaran tidak bisa dilanjutkan tanpa itu. Ringkasannya
   ada di [Keamanan dan privasi data](/kenalan/privasi/).
4. Masuk dengan surel dan kata sandi itu.

Kalau kamu diundang oleh pemilik usaha lain, kamu tetap mendaftar dengan cara
yang sama. Usaha yang mengundangmu akan muncul di daftar usahamu begitu kamu
masuk.

## Membuat usaha pertama

Setelah masuk pertama kali, kamu langsung dibawa ke **Tambah usaha baru**.
Ada tiga isian.

### Nama usaha

Nama yang akan tercetak besar di kepala setiap laporan. Pakai nama resmi
usahamu — yang tertera di NIB atau papan nama — bukan julukan.

Nama bisa diubah kapan saja lewat **Pengaturan › Profil usaha**.

### Jenis usaha

| Pilihan | Untuk |
|---|---|
| **Dagang** | Membeli barang lalu menjual kembali — toko kelontong, warung, distributor |
| **Jasa** | Menjual tenaga atau keahlian — bengkel, salon, konsultan, laundry |
| **Manufaktur** | Mengolah bahan menjadi barang — katering, konveksi, mebel |
| **Campuran** | Lebih dari satu dari yang di atas |

Jenis usaha menentukan bagan akun awal yang disiapkan. Usaha dagang langsung
mendapat akun Persediaan dan Harga Pokok Penjualan; usaha jasa tidak.

### Bentuk badan

:::danger[Pilihan ini menentukan pajakmu sepanjang tahun]
**Orang pribadi** berhak atas pembebasan PPh Final untuk omzet sampai Rp500
juta setahun. **CV, PT, firma, dan koperasi** tidak — mereka kena sejak rupiah
pertama.

Kalau usahamu berbentuk CV tapi kamu memilih orang pribadi, RapiKas akan
menghitung pajakmu terlalu kecil, dan selisihnya baru ketahuan saat diperiksa.
:::

| Pilihan | Pilih kalau |
|---|---|
| **Perseorangan / orang pribadi** | Usahamu atas namamu sendiri, tanpa akta pendirian badan |
| **CV** | Ada akta CV |
| **PT** | Ada akta PT |
| **Firma** | Ada akta firma |
| **Koperasi** | Berbentuk koperasi |

## Apa yang terjadi saat kamu menekan "Buat pembukuannya"

RapiKas menyiapkan tiga hal dalam beberapa detik:

1. **Basis data sendiri** untuk usaha itu — bukan baris tambahan di tabel
   bersama, melainkan wadah yang terpisah penuh
2. **Bagan akun standar** SAK EMKM, disesuaikan dengan jenis usahamu
3. **Tahun buku** berjalan dengan dua belas periode bulanan

Kamu lalu dibawa ke dasbor usaha itu.

Kalau usahanya sudah berjalan sebelum memakai RapiKas, isi
[Saldo awal](/siap/saldo-awal/) **sebelum mencatat transaksi pertama** — uang
di laci dan rekening, piutang, utang, dan barang di rak. Daftar barang di rak
bisa difoto supaya jumlah dan nilainya terisi sendiri.

## Menambah usaha berikutnya

Menu pojok kanan atas › **Ganti usaha** › **Tambah usaha baru**.

Prosesnya sama. Usaha kedua tidak bisa melihat angka usaha pertama, dan
sebaliknya — kamu yang berpindah di antara keduanya.

## Menutup pembukuan

Usaha yang sudah tidak berjalan bisa ditutup lewat **Pengaturan › Profil
Usaha**, bagian paling bawah: **Tutup pembukuan ini**.

**Hanya pemilik yang bisa menutupnya.** Admin mengurus segalanya di dalam
usaha, tetapi tidak bisa mencabut jalan masuk semua orang sekaligus.

Untuk menegaskan, kamu diminta **mengetik nama usahanya**. Nama yang salah ketik
tidak menutup apa pun — pengaman supaya tidak ada pembukuan yang tertutup karena
salah klik.

Sesudah ditutup:

- Usahanya **hilang dari daftar pilihan** dan tidak bisa dibuka siapa pun saat
  bekerja sehari-hari, termasuk pemiliknya sendiri
- **Datanya tidak dihapus.** Seluruh jurnal, faktur, dan foto nota tetap
  tersimpan utuh
- Pemilik tetap **melihatnya di halaman pemilihan usaha** dan bisa **membukanya
  kembali** kapan saja
- Penutupannya tercatat di jejak aktivitas

## Menghapus usaha sungguhan

Tidak ada tombol untuk menghapus usaha beserta datanya dari dalam portal. Itu
disengaja — catatan keuangan sebaiknya tidak bisa lenyap karena satu klik.

Kalau datanya memang harus dibuang, misalnya atas permintaan pemiliknya,
kirim surel ke [rapikas@agung.my.id](mailto:rapikas@agung.my.id) dari alamat
surel pemilik usaha. Penghapusan hanya bisa dijalankan dari baris perintah
server, dengan pengaman berlapis:

- Harus menyebut kode usahanya **dan** mengetik namanya dengan benar
- **Dicadangkan dulu** secara otomatis; kalau pencadangan gagal, penghapusan
  dibatalkan
- Membuang basis data, seluruh lampiran, dan pendaftarannya
- Meninggalkan jejak yang menyebut nama usaha yang dihapus

Penghapusan **tidak dapat dibatalkan.** Kalau ragu, cukup tutup pembukuannya.
