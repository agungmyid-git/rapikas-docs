---
title: Opname dan penyesuaian
description: Menghitung stok fisik, mencatat selisihnya dengan benar, dan mencari penyebab stok yang tidak cocok.
---

Opname adalah menghitung stok fisik di gudang atau rak, lalu membandingkannya
dengan catatan. Selisih hampir selalu ada — barang rusak, susut, salah hitung,
atau hilang.

## Kapan opname

- **Akhir bulan**, sebelum tutup periode — paling ideal
- **Akhir tahun**, sebelum tutup tahun — sangat dianjurkan
- Kapan pun kamu curiga angkanya meleset

## Mencatat hasil opname

1. Buka **Data › Barang & Jasa**, pilih barangnya
2. Pilih **Sesuaikan**
3. Isi **tanggal** opname
4. Isi **jumlah hasil hitung fisik** — angka yang benar-benar kamu hitung,
   bukan selisihnya
5. Isi **keterangan**, misalnya "opname akhir Desember, 2 kg busuk"
6. Simpan

**Kamu tidak perlu menghitung selisihnya.** RapiKas membandingkan angka fisikmu
dengan catatan, lalu menjurnalkan selisihnya sendiri.

| Hasil | Yang dicatat |
|---|---|
| **Fisik lebih sedikit** | Persediaan berkurang; selisihnya menjadi **Beban Selisih Persediaan** |
| **Fisik lebih banyak** | Persediaan bertambah; selisihnya mengurangi Beban Selisih Persediaan |
| **Sama persis** | Tidak ada yang dicatat |

Nilai selisihnya dihitung dengan harga rata-rata saat itu. Hasilnya muncul
sebagai pesan: "Stok disesuaikan. Selisih Rp… (kurang) sudah dijurnalkan."

### Isi dari foto lembar opname

Di kotak penyesuaian ada **Isi dari foto lembar opname**. Potret lembar hitung
fisikmu — boleh berisi banyak barang sekaligus:

- **Jumlah fisik** diambil dari baris yang memuat nama (atau kode) barang yang
  sedang dibuka, misalnya `JERUK MEDAN 118 KG` → 118.
- **Tanggal hitung** dan **keterangan** ("Hasil stok opname, lembar …") ikut
  terisi.
- Fotonya menempel di **jurnal penyesuaian** yang terbentuk, sebagai bukti.
  Kalau ternyata tidak ada selisih, tidak ada jurnal — fotonya tidak disimpan.

Lembar yang sama bisa dipakai berulang untuk barang lain: buka barang
berikutnya, pilih foto yang sama, dan jumlahnya diambil dari barisnya sendiri.
Periksa angka yang ditandai **kuning** sebelum menyimpan, terutama untuk tulisan
tangan.

## Kenapa lewat penyesuaian, bukan diubah langsung

Mengubah angka stok langsung akan membuat persediaan berkurang tanpa sebab yang
tercatat. Labamu tampak sama, padahal ada kerugian nyata yang tidak pernah
masuk laporan.

Lewat penyesuaian, selisihnya muncul sebagai **beban** di Laba Rugi — terlihat,
punya tanggal, punya keterangan. Kalau setiap bulan selisihnya membesar,
laporan akan menunjukkannya.

## Selisih yang besar

Sebelum menyesuaikan, cari dulu penyebabnya. Selisih besar sering kali **bukan
kerugian**, melainkan pencatatan yang terlewat:

- **Kulakan belum dicatat** — fisik lebih banyak dari catatan
- **Penjualan belum dicatat** — fisik lebih sedikit
- **Retur belum dicatat**
- **Barang tercatat dengan kode lain** — dua barang mirip yang tertukar

Kalau penyebabnya pencatatan yang terlewat, catat transaksinya, bukan
menyesuaikan. Penyesuaian hanya untuk selisih yang memang kehilangan nyata.

:::tip
Opname yang rutin membuat selisihnya kecil dan mudah dijelaskan. Opname setahun
sekali menghasilkan selisih besar yang penyebabnya sudah tidak bisa dilacak.
:::
