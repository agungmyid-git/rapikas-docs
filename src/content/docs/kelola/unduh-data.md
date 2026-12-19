---
title: Unduh semua data
description: Mengambil seluruh isi pembukuan dalam satu berkas ZIP — CSV untuk Excel beserta seluruh lampiran.
---

Data pembukuan milikmu, bukan milik RapiKas. Kamu bisa mengambil **seluruhnya**
kapan saja, tanpa meminta kepada siapa pun.

## Cara mengunduh

1. Masuk sebagai **pemilik** usaha. Peran lain tidak bisa mengunduh.
2. Buka **Pengaturan › Unduh Semua Data**.
3. Tekan **Unduh semua data (ZIP)**.

Unduhan tercatat di [Jejak Aktivitas](/kelola/log/), sehingga kamu tahu kapan
dan oleh siapa data pernah diambil.

## Isi berkas ZIP

```
rapikas-<usaha>-<tanggal>/
    BACA-SAYA.txt        penjelasan isi dan jumlah baris tiap tabel
    profil-usaha.csv     identitas usaha
    data/                satu CSV per tabel: akun, jurnal, jurnal_baris,
                         kontak, akun_kas, barang, kartu_stok, pembayaran,
                         aset_tetap, pajak_final, dan lainnya
    lampiran/            seluruh foto nota, faktur, dan rekening koran
```

- CSV memakai **pemisah titik koma** dan UTF-8, sehingga langsung terbuka rapi
  di Excel berbahasa Indonesia maupun Google Sheets.
- Nomor rekening, NPWP, dan lampiran sudah **dibuka dari enkripsinya** —
  terbaca dan terbuka biasa.
- Kolom `id` dan `..._id` menghubungkan antartabel. Contoh:
  `jurnal_baris.jurnal_id` menunjuk `jurnal.id`, `jurnal_baris.akun_id`
  menunjuk `akun.id`.

:::danger[Berkas ZIP tidak terenkripsi]
Di dalamnya ada nomor rekening, NPWP, kontak pelanggan dan pemasok, dan foto
bukti transaksi. Begitu diunduh, keamanannya sepenuhnya tanggung jawabmu.
Simpan di tempat yang hanya kamu yang bisa membuka, dan **jangan kirim lewat
grup percakapan**.
:::

## Kapan sebaiknya mengunduh

- **Rutin**, misalnya setiap tutup bulan, sebagai salinan pribadimu di Google
  Drive atau penyimpanan lain milikmu.
- **Sebelum tutup tahun** — simpan bersama laporan tahunan.
- **Sebelum meminta penghapusan** usaha. Aturan pajak mewajibkan pembukuan
  disimpan 10 tahun.
- Saat menyerahkan data ke akuntan atau konsultan pajak.

Supaya tidak perlu mengunduh manual, nyalakan
[Salinan ke Google Drive](/kelola/salinan-drive/).

Lihat juga [Keamanan dan privasi data](/kenalan/privasi/).
