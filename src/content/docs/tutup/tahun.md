---
title: Tutup tahun
description: Menutup tahun buku, memindahkan laba ke saldo laba, dan membuka tahun buku baru.
---

Di akhir tahun buku, akun pendapatan dan beban dikosongkan, dan laba atau rugi
setahun dipindahkan ke **Saldo Laba**. Tahun berikutnya mulai dari nol untuk
Laba Rugi, sementara Posisi Keuangan melanjutkan dari keadaan terakhir.

## Siapa yang menjalankannya

**Tutup tahun tidak ada tombolnya di portal.** Karena tidak bisa dibatalkan
dengan mudah, penutupan tahun dijalankan oleh **pengelola portal** dari baris
perintah server:

```bash
php artisan rapikas:tutup-tahun <kode-usaha>
```

Sebagai pemilik atau admin, tugasmu menyiapkan semuanya sampai siap ditutup,
lalu menghubungi pengelola portal.

## Sebelum meminta tutup tahun

**Seluruh dua belas periode harus sudah ditutup.** Tahun yang masih memuat
periode terbuka tidak bisa ditutup. Ikuti [Tutup bulan](/tutup/periode/) sampai
Desember.

Lalu periksa empat hal:

- **Neraca Saldo seimbang**
- **Stok sudah dicocokkan** dengan opname fisik akhir tahun
- **Piutang dan utang sesuai kenyataan.** Piutang yang jelas tidak mungkin
  tertagih sebaiknya dihapuskan lewat [jurnal manual](/transaksi/jurnal/)
  sekarang, bukan dibawa ke tahun depan
- **Penyusutan Desember sudah dijalankan**

Menutup tahun dengan angka yang belum benar berarti kesalahannya terbawa
sebagai saldo awal tahun berikutnya.

## Yang terjadi saat ditutup

Terbentuk **satu jurnal penutup** yang seimbang:

1. Seluruh akun **pendapatan dan beban dinolkan**
2. Selisihnya — laba atau rugi tahun itu — dipindahkan ke **Saldo Laba**
3. Akun neraca — kas, piutang, persediaan, utang, modal — **terbawa** dengan
   saldo akhirnya

**Neraca tetap seimbang** sesudahnya. Total aset tidak berubah sedikit pun;
yang berpindah hanya pembagian di sisi ekuitas.

## Membuka tahun buku baru

Di **Tiap Bulan › Tutup Periode**, pilih **Buka tahun buku baru**. RapiKas
membuat **dua belas periode** baru untuk tahun berikutnya.

Kamu boleh membuka tahun baru sebelum tahun lama ditutup — misalnya untuk mulai
mencatat transaksi Januari sambil menunggu opname Desember selesai. Yang tidak
boleh adalah menutup tahun lama selama masih ada periodenya yang terbuka.

:::caution[Tanggal bawaan ikut berpindah]
Hanya satu tahun buku yang **aktif** pada satu waktu, dan tahun yang aktif
menentukan **tanggal bawaan di seluruh formulir**. Begitu tahun 2027 dibuka,
formulir baru otomatis bertanggal 2027.

Kalau kamu masih mencatat transaksi Desember 2026 sesudahnya, **periksa
tanggalnya setiap kali** — transaksi Desember yang tanpa sengaja tercatat di
Januari akan menggeser laba dari satu tahun ke tahun berikutnya.
:::
