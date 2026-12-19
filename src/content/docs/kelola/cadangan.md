---
title: Cadangan data
description: Bagaimana data pembukuan dicadangkan dan dipulihkan, serta apa yang bisa kamu minta bila terjadi kekeliruan.
---

Pembukuan setiap usaha dicadangkan **setiap hari** dan disimpan **di luar
server** tempat RapiKas berjalan. Kalau servernya rusak, datanya tidak ikut
hilang.

## Cadangan dienkripsi

Cadangan **dienkripsi (AES-256) sebelum meninggalkan server**, lalu disimpan
90 hari. Kunci untuk membukanya tidak disimpan di server maupun di tempat
penyimpanan cadangan — hanya pengelola yang memegangnya, terpisah. Jadi siapa
pun yang membobol server atau tempat penyimpanan cadangan tetap tidak bisa
membaca isinya.

Cadangan ini milik pengelola untuk keperluan pemulihan. Kalau kamu ingin
**salinan sendiri** yang bisa kamu buka dan olah, pakai
[Unduh semua data](/kelola/unduh-data/).

## Satu cadangan per usaha

Setiap usaha dicadangkan ke berkasnya sendiri, terpisah dari usaha lain.

Pemisahan ini disengaja: kalau satu usaha perlu dikembalikan ke keadaan
kemarin — misalnya karena data terlanjur keliru dimasukkan — usaha itu bisa
dipulihkan **tanpa menyentuh pembukuan usaha lain** yang tidak bermasalah.

Pemulihan sebagian semacam itu jauh lebih sering dibutuhkan daripada memulihkan
seluruh portal.

## Kalau perlu dipulihkan

Pemulihan dilakukan oleh **pengelola portal**, bukan dari dalam aplikasi.
Kirim surel ke [rapikas@agung.my.id](mailto:rapikas@agung.my.id) dari alamat
surel pemilik usaha, dengan menyebut:

- **Nama usaha** yang perlu dipulihkan
- **Tanggal** keadaan yang diinginkan — misalnya "seperti sebelum 14 Desember"
- **Apa yang terjadi** — supaya pengelola bisa memastikan tanggal yang tepat

:::caution[Pemulihan menghapus yang sesudahnya]
Memulihkan ke keadaan kemarin berarti **semua yang dicatat sesudah itu
hilang**. Kalau sesudah kekeliruan itu sudah ada transaksi lain yang benar,
transaksi itu harus dicatat ulang.

Untuk kekeliruan kecil, [membatalkan](/transaksi/membatalkan/) atau
[jurnal koreksi](/transaksi/jurnal/) hampir selalu lebih baik daripada
pemulihan.
:::

## Sebelum menghapus usaha

Usaha selalu **dicadangkan otomatis sesaat sebelum dihapus**. Kalau pencadangan
itu gagal, penghapusannya dibatalkan. Lihat
[Membuat usaha](/siap/membuat-usaha/#menghapus-usaha-sungguhan).

## Lampiran ikut dicadangkan

Foto nota, kuitansi, dan bukti transfer **ikut disalin** bersama angka-angka
pembukuannya.

Cadangan yang hanya memuat angka akan memulihkan pembukuan yang utuh tetapi
menunjuk bukti-bukti yang sudah tidak ada — dan kekurangan itu baru ketahuan
tepat saat buktinya justru diperlukan.
