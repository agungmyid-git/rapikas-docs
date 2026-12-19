---
title: Salinan ke Google Drive
description: Mengirim salinan lengkap pembukuan secara otomatis ke Google Drive milikmu sendiri, harian, mingguan, atau bulanan.
---

Selain [mengunduh sendiri](/kelola/unduh-data/), kamu bisa meminta RapiKas
**mengirim salinan lengkap pembukuan ke Google Drive milikmu** secara
terjadwal. Salinan itu milikmu: bisa kamu olah, bagikan ke akuntan, atau
simpan selamanya — juga kalau suatu saat kamu berhenti memakai RapiKas.

## Menyambungkan

1. Masuk sebagai **pemilik** usaha. Peran lain tidak bisa.
2. Buka **Pengaturan › Salinan ke Drive**.
3. Tekan **Hubungkan Google Drive**, pilih akun Google-mu, lalu **izinkan**.
   Pastikan kotak izin Google Drive tercentang.
4. Kamu dikembalikan ke RapiKas, dan **salinan pertama langsung dikirim**.
   Buka Google Drive-mu: ada folder baru **"RapiKas - nama usahamu"**.

## Apa yang dikirim

Isinya sama dengan [Unduh semua data](/kelola/unduh-data/): satu berkas ZIP
berisi CSV setiap tabel, profil usaha, seluruh lampiran, dan BACA-SAYA.txt.

- **Jadwal**: pilih *Setiap hari*, *Setiap minggu* (bawaan), atau *Setiap
  bulan*. Salinan terjadwal dikirim sekitar pukul **02.15 WIB**. Ingat, hanya
  12 salinan terbaru yang disimpan: jadwal harian berarti riwayatnya 12 hari,
  mingguan sekitar 3 bulan, bulanan setahun.
- **Kirim salinan sekarang** mengirim satu salinan saat itu juga.
- **12 salinan terbaru** dibiarkan di folder; yang lebih tua dibuang otomatis.
  Mau menyimpan salinan tertentu lebih lama? Pindahkan berkasnya ke folder
  lain di Drive-mu.

## Izin yang diminta

RapiKas hanya meminta izin **"berkas yang dibuat oleh aplikasi ini"**
(`drive.file`) dan alamat surel akunmu. Artinya:

- RapiKas **tidak bisa melihat, membaca, atau mengubah berkas lain** di
  Google Drive-mu.
- RapiKas hanya bisa mengelola folder dan berkas salinan yang dibuatnya
  sendiri.
- Token izinnya disimpan **terenkripsi** di server RapiKas.

## Memutus sambungan

Tekan **Putuskan** di halaman yang sama. Izinnya dicabut dan RapiKas berhenti
mengirim. **Salinan yang sudah ada di Drive-mu tidak dihapus.**

Kamu juga bisa mencabut izin dari sisi Google, di
[myaccount.google.com/connections](https://myaccount.google.com/connections).
RapiKas akan mengetahuinya pada pengiriman berikutnya dan memutus sambungan.

## Kalau gagal

Halaman *Salinan ke Drive* menampilkan waktu salinan terakhir yang berhasil
dan pesan galat percobaan terakhir. Penyebab yang paling sering:

- **Drive penuh** — kosongkan ruang atau tambah kapasitas.
- **Folder salinan dihapus** — tidak apa-apa; RapiKas membuat folder baru
  pada pengiriman berikutnya.
- **Izin dicabut** — sambungan terputus; hubungkan ulang.

:::danger[Salinan di Drive tidak terenkripsi]
Isinya nomor rekening, NPWP, kontak pelanggan dan pemasok, dan foto bukti
transaksi. Keamanannya bergantung pada **akun Google-mu**: pakai kata sandi
yang kuat, nyalakan **verifikasi 2 langkah**, dan hati-hati saat membagikan
foldernya.
:::
