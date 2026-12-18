---
title: Kartu stok
description: Riwayat keluar-masuk tiap barang dan cara RapiKas menghitung harga pokok dengan rata-rata bergerak.
---

Setiap barang dagang punya **kartu stok**: daftar berurutan setiap kali barang
itu masuk dan keluar, lengkap dengan saldo dan harga rata-rata sesudah tiap
baris.

Buka **Data › Barang & Jasa**, pilih barangnya.

## Yang tercatat di kartu stok

Setiap baris mencatat satu gerakan:

| Sumber | Arah |
|---|---|
| Saldo awal | masuk |
| Pembelian | masuk |
| Retur penjualan | masuk |
| Penjualan | keluar |
| Retur pembelian | keluar |
| Penyesuaian stok | masuk atau keluar |

Setiap baris membawa: jumlah, harga per satuan, **saldo jumlah sesudahnya**,
**harga rata-rata sesudahnya**, dan **nilai persediaan sesudahnya**.

Kalau kamu bertanya "kenapa harga pokok penjualan kemarin segini?", jawabannya
ada di baris tepat sebelum penjualan itu.

## Rata-rata bergerak

RapiKas memakai **rata-rata bergerak**, bukan FIFO atau LIFO. Ini satu-satunya
metode yang tersedia.

**Saat barang masuk dengan harga berbeda, rata-ratanya dihitung ulang.**

| Kejadian | Jumlah | Harga | Saldo | Rata-rata |
|---|---:|---:|---:|---:|
| Stok awal | 10 kg | 20.000 | 10 kg | 20.000 |
| Kulakan | 10 kg | 24.000 | 20 kg | **22.000** |
| Terjual | 5 kg | — | 15 kg | 22.000 |
| Kulakan | 15 kg | 25.000 | 30 kg | **23.500** |

**Barang keluar tidak mengubah rata-ratanya.** Penjualan 5 kg di atas memakai
harga pokok Rp22.000/kg, dan rata-rata sesudahnya tetap Rp22.000.

**Ongkos angkut dan diskon pemasok masuk ke harga.** Kulakan Rp240.000 dengan
ongkos angkut Rp10.000 berarti harga masuknya Rp25.000/kg untuk 10 kg, bukan
Rp24.000.

## Urutannya berpengaruh

Rata-rata bergerak bersifat **berurutan**: harga pokok satu penjualan bergantung
pada saldo tepat sebelumnya. Mencatat kulakan dengan tanggal mundur akan
menggeser harga pokok semua penjualan sesudah tanggal itu.

Karena itu, catat transaksi dengan **tanggal sebenarnya** terjadi, dan sedekat
mungkin dengan hari kejadiannya.

## Kartu stok adalah acuannya

Kolom stok dan nilai persediaan yang terlihat di daftar barang sebenarnya hanya
**salinan baris terakhir kartu stok**. Kalau keduanya tampak berbeda, yang benar
selalu kartu stok.

Pengelola portal bisa menyusun ulang seluruh salinan itu dari awal:

```bash
php artisan rapikas:hitung-ulang-stok
```

Perintah itu membaca setiap kartu stok dari baris pertama dan menghitung ulang
semuanya. Hasilnya selalu sama dengan hitungan aslinya — kalau berbeda,
salinannya yang tadinya keliru. Tidak ada data yang hilang.

## Pembatalan menyusun ulang rata-ratanya

Membatalkan pembelian tidak sekadar mengurangi stok — rata-ratanya disusun
ulang seolah pembelian itu tidak pernah terjadi. Itu sebabnya **pembelian yang
barangnya sudah terjual tidak bisa dibatalkan**: harga pokok penjualan yang
sudah tercatat akan kehilangan asalnya.
