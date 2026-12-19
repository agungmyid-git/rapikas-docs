---
title: Aset tetap
description: Mendaftarkan peralatan, kendaraan, dan bangunan usaha, menghitung penyusutannya tiap bulan, dan melepas aset yang dijual atau dibuang.
---

Aset tetap adalah barang yang dipakai usaha **lebih dari setahun** dan tidak
untuk dijual: etalase, mesin, kendaraan, bangunan, komputer.

Buka **Data › Aset Tetap**.

## Kenapa tidak dicatat sebagai beban saja

Membeli etalase Rp12 juta lalu mencatatnya sebagai beban bulan itu akan membuat
bulan itu tampak rugi besar, dan sebelas bulan sesudahnya tampak untung lebih
dari kenyataan — padahal etalasenya dipakai sepanjang tahun.

Penyusutan membagi harganya ke bulan-bulan selama ia dipakai.

## Mendaftarkan aset

| Isian | Contoh |
|---|---|
| **Kode** dan **nama** | `ETL-01`, Etalase kaca 2 meter |
| **Kategori** | Peralatan, kendaraan, bangunan |
| **Tanggal perolehan** | Tanggal mulai dimiliki |
| **Harga perolehan** | Rp12.000.000, termasuk ongkos kirim dan pasang |
| **Nilai residu** | Taksiran harga jualnya di akhir umur, misalnya Rp1.200.000 |
| **Umur** | Dalam **bulan** — 60 untuk lima tahun |
| **Akun** | Akun aset, akumulasi penyusutan, beban penyusutan, dan **dibayar dari** |

Akun-akunnya biasanya sudah terisi sesuai kategori. "Dibayar dari" adalah
tempat uang atau akun utang yang dipakai untuk membelinya.

**Nilai residu harus lebih kecil dari harga perolehan.**

Saat disimpan, perolehannya langsung dijurnalkan: akun aset bertambah, dan
tempat uang atau utang yang kamu pilih ikut bergerak.

### Isi dari foto nota

Di atas formulir ada kotak **Isi dari foto nota**. Potret nota atau faktur
pembelian asetnya:

- **Tanggal perolehan** dan **harga perolehan** (total nota) terisi.
- **Nama aset** diisi dari nama barang di nota — hanya bila notanya berisi satu
  barang. Kalau lebih, isi sendiri.
- **Keterangan** diisi nama toko dan nomor notanya.
- Akun-akunnya tetap kamu pilih.

Kalau ada ongkos kirim atau pasang di nota terpisah, tambahkan sendiri ke harga
perolehan. Fotonya tersimpan sebagai **Bukti perolehan** di halaman aset,
dan bukti lain (misalnya BPKB atau kuitansi pasang) bisa ditambahkan dari sana.

:::note[Aset yang sudah dimiliki sebelum memakai RapiKas]
Masukkan lewat [Saldo awal](/siap/saldo-awal/), bukan didaftarkan sebagai
pembelian baru. Kalau tidak, aset itu akan tercatat seolah baru dibayar hari
ini.
:::

## Penyusutan

RapiKas memakai **metode garis lurus**: nilai yang sama setiap bulan.

```
penyusutan per bulan = (harga perolehan − nilai residu) ÷ umur dalam bulan
```

Etalase di atas: (12.000.000 − 1.200.000) ÷ 60 = **Rp180.000 per bulan**.

### Menjalankannya tiap bulan

Pilih **Susutkan** di halaman aset tetap, lalu pilih periodenya. Semua aset
yang jatuh tempo disusutkan sekaligus. Kalau tidak ada yang perlu disusutkan
bulan itu, RapiKas memberi tahu dan tidak mencatat apa pun.

Jurnal yang terbentuk untuk etalase itu:

| Akun | Debit | Kredit |
|---|---:|---:|
| Beban Penyusutan | 180.000 | |
| Akumulasi Penyusutan Peralatan | | 180.000 |

### Aturan yang dijaga

- **Belum berjalan pada bulan perolehan.** Etalase yang dibeli 15 Maret mulai
  disusutkan April
- **Satu aset hanya disusutkan sekali per periode** — menekan Susutkan dua kali
  tidak menggandakannya
- **Berhenti tepat pada dasar penyusutan.** Akumulasinya tidak akan pernah
  melebihi harga perolehan dikurangi nilai residu
- **Nilai residu tidak ikut disusutkan** — itu bagian yang diharapkan kembali
  saat aset dijual

Jalankan penyusutan **sebelum tutup bulan**. Bulan yang sudah ditutup tidak
menerima jurnal penyusutan.

## Melepas aset

Saat aset dijual, dibuang, atau rusak tak terpakai, pilih **Lepas** di halaman
asetnya, lalu isi:

- **Tanggal** pelepasan
- **Nilai pelepasan** — harga jualnya, atau nol kalau dibuang
- **Tempat uang** yang menerima hasil penjualannya — tidak perlu diisi kalau
  nilainya nol

RapiKas membandingkan harga jual dengan **nilai buku** saat itu (harga
perolehan dikurangi akumulasi penyusutan):

| Keadaan | Dicatat sebagai |
|---|---|
| Dijual **di atas** nilai buku | Keuntungan |
| Dijual **di bawah** nilai buku | Kerugian |
| **Dibuang** | Kerugian sebesar seluruh nilai bukunya |

Aset dan akumulasi penyusutannya dihapus dari neraca, dan selisihnya muncul di
Laba Rugi.
