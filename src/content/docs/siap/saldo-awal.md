---
title: Saldo awal
description: Memasukkan keadaan keuangan usaha yang sudah berjalan sebelum memakai RapiKas.
---

Kalau usahamu sudah berjalan sebelum memakai RapiKas, saldo awal adalah titik
mulainya: berapa uang yang ada, berapa stok, siapa berutang, dan berapa utangmu
— pada satu tanggal.

Usaha yang benar-benar baru mulai dari nol boleh melewati halaman ini.

Buka **Pengaturan › Saldo Awal**. Menu ini terlihat oleh **admin** dan
**pemilik**.

## Pilih tanggalnya dulu

Saldo awal berlaku pada **satu tanggal**, biasanya hari terakhir sebelum kamu
mulai mencatat di RapiKas. Kalau kamu mulai mencatat 1 Januari, saldo awalnya
per 31 Desember.

Pilih tanggal yang angkanya bisa kamu buktikan: akhir bulan saat ada rekening
koran, atau hari saat kamu menghitung stok.

## Yang dimasukkan

| Bagian | Isinya | Diambil dari |
|---|---|---|
| **Tempat uang** | Saldo tiap laci, rekening, dompet digital | Hitungan laci, rekening koran, riwayat aplikasi |
| **Persediaan** | Jumlah **dan nilai** tiap barang | Hasil hitung fisik dikali harga kulakan terakhir |
| **Piutang** | Siapa berutang padamu, berapa | Catatan bon pelanggan |
| **Utang** | Kamu berutang pada siapa, berapa | Nota pemasok yang belum dibayar |
| **Aset tetap** | Peralatan, kendaraan, bangunan | Daftar aset beserta nilainya |

Selisih antara yang kamu punya dan yang kamu utang otomatis menjadi **Modal
Pemilik**. Kamu tidak perlu menghitungnya.

## Aturan yang dijaga RapiKas

**Neracanya selalu seimbang.** Apa pun yang kamu masukkan, selisihnya ditampung
di modal sehingga aset selalu sama dengan kewajiban ditambah ekuitas.

**Stok tanpa nilai ditolak.** Barang yang jumlahnya diisi tapi nilainya kosong
tidak bisa disimpan — persediaan bernilai nol membuat harga pokok penjualan
pertamamu salah.

**Nilai persediaan di neraca sama persis dengan kartu stok.** Saldo awal setiap
barang langsung menjadi baris pertama kartu stoknya.

**Akun pendapatan dan beban tidak bisa diberi saldo awal.** Saldo awal adalah
keadaan pada satu tanggal; pendapatan dan beban adalah apa yang terjadi selama
suatu masa. Laba tahun-tahun sebelumnya sudah termasuk di modal.

**Saldo negatif dibalik sisinya.** Kalau kamu memasukkan saldo bank minus
karena cerukan, RapiKas mencatatnya di sisi kewajiban, bukan sebagai aset
negatif.

**Menyimpan ulang mengganti, bukan menggandakan.** Kalau kamu salah ketik lalu
menyimpan lagi, yang lama diganti seluruhnya.

## Saldo awal terkunci begitu ada transaksi

:::caution[Luangkan waktu di langkah ini]
Begitu ada satu transaksi tercatat sesudah tanggal saldo awal, halaman ini
terkunci. Mengubahnya sesudah itu akan menggeser seluruh angka yang sudah
dihitung di atasnya.

Kalau ternyata ada yang keliru, koreksinya lewat **jurnal penyesuaian**, bukan
dengan membuka saldo awal lagi. Lihat [Jurnal manual](/transaksi/jurnal/).
:::

Cara aman: masukkan saldo awal, buka **Laporan › Posisi Keuangan** per tanggal
itu, periksa angkanya, baru mulai mencatat transaksi.
