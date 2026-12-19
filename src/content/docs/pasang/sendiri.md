---
title: Pasang sendiri
description: Memasang RapiKas di laptop, komputer kantor, atau server sendiri dengan Docker — data 100% di tanganmu.
---

RapiKas adalah **perangkat lunak bebas**. Selain memakai layanan di
[rapikas.web.id](https://rapikas.web.id), kamu boleh memasangnya sendiri:
di laptop, komputer kantor, atau server milikmu. Seluruh data tersimpan di
mesinmu sendiri dan tidak pernah lewat server pengembang.

:::caution[Memasang sendiri berarti mengurus sendiri]
Keamanan, cadangan, dan pembaruan menjadi tanggung jawabmu sebagai
pengelola instalasi. Kalau ragu, pakai layanan resmi atau minta
[dipasangkan](/pasang/jasa/).
:::

## Yang dibutuhkan

- **Docker** dan **Docker Compose** versi 2.23 atau lebih baru.
  - Windows / macOS: [Docker Desktop](https://www.docker.com/products/docker-desktop/).
  - Linux: `curl -fsSL https://get.docker.com | sh`.
- RAM kosong minimal **2 GB**.

## Langkah pemasangan

1. **Buat folder dan unduh dua berkas.**

   ```bash
   mkdir rapikas && cd rapikas
   curl -fsSLO https://raw.githubusercontent.com/agungmyid-git/rapikas/main/compose.yaml
   curl -fsSL  https://raw.githubusercontent.com/agungmyid-git/rapikas/main/.env.mandiri.contoh -o .env
   ```

   Di Windows, kamu juga bisa membuka kedua alamat itu di peramban lalu
   menyimpannya sebagai `compose.yaml` dan `.env` di satu folder.

2. **Isi kata sandi basis data** di `.env`: `DB_PASSWORD` dan
   `MARIADB_ROOT_PASSWORD`. Pakai teks acak yang panjang.

3. **Buat kunci enkripsi**, lalu salin hasilnya ke `APP_KEY` di `.env`:

   ```bash
   docker compose run --rm --no-deps --entrypoint php app artisan key:generate --show
   ```

   :::danger[Simpan APP_KEY di tempat aman]
   Nomor rekening, NPWP, dan seluruh lampiran dienkripsi dengan kunci ini.
   **Kunci hilang = data itu tidak bisa dibuka lagi**, termasuk dari
   cadangan. Simpan salinannya di pengelola kata sandi atau flashdisk.
   :::

4. **Nyalakan.**

   ```bash
   docker compose up -d
   ```

   Saat pertama kali, Docker mengunduh image dan menyiapkan basis data —
   tunggu sekitar satu menit.

5. **Buat akun pengelola.**

   ```bash
   docker compose exec app php artisan rapikas:pasang
   ```

   Jawab nama, surel, dan kata sandi.

6. **Buka** <http://localhost:8080>, masuk dengan akun tadi, lalu buat
   usaha pertamamu. Lanjutkan dari [Mulai dari mana](/kenalan/mulai-dari-mana/).

## Dipakai bersama di jaringan kantor

Komputer lain di jaringan yang sama bisa membuka
`http://<alamat-IP-komputer-ini>:8080`. Ubah `APP_URL` di `.env` menjadi
alamat itu, lalu jalankan `docker compose up -d` lagi.

## Dengan domain sendiri dan HTTPS

Di server yang punya alamat publik:

1. Arahkan DNS domainmu, misalnya `pembukuan.usahaanda.id`, ke IP server.
2. Ubah `.env`:

   ```ini
   APP_URL=https://pembukuan.usahaanda.id
   SERVER_NAME=pembukuan.usahaanda.id
   SESSION_SECURE_COOKIE=true
   RAPIKAS_PORTA_HTTP=80
   RAPIKAS_PORTA_HTTPS=443
   ```

3. `docker compose up -d`. Sertifikat HTTPS dibuat otomatis (Let's Encrypt).

## Pendaftaran usaha

Secara bawaan, halaman **Daftar** dimatikan (`RAPIKAS_PENDAFTARAN_TERBUKA=false`)
supaya orang asing tidak bisa membuat akun di instalasimu. Usaha baru tetap
bisa kamu tambahkan dari dalam aplikasi. Nyalakan (`true`) hanya kalau kamu
memang membuka layanan untuk orang lain — dan ingat, sebagai penyelenggara
kamu menjadi pengendali data mereka menurut UU PDP.

## Cadangan

Cadangan basis data dan lampiran dibuat **setiap hari pukul 23.30 WIB** ke
folder `cadangan/` di samping `compose.yaml`, dan disimpan 30 hari.

- Salin folder itu secara berkala **ke tempat lain**: flashdisk, NAS, atau
  Google Drive-mu. Cadangan di mesin yang sama ikut hilang kalau mesinnya
  rusak.
- Berkas SQL di dalamnya **tidak terenkripsi** (kecuali kolom rekening/NPWP
  dan lampiran). Simpan di tempat yang aman.
- Kamu juga bisa memakai [Unduh semua data](/kelola/unduh-data/) dan
  [Salinan ke Google Drive](/kelola/salinan-drive/). Yang kedua butuh
  kredensial Google milikmu sendiri (`GOOGLE_DRIVE_CLIENT_ID` dan
  `GOOGLE_DRIVE_CLIENT_SECRET`); kredensial yang sama sekaligus menyalakan
  [Masuk dengan Google](/kelola/masuk-google/). Daftarkan dua redirect URI:
  `https://<domainmu>/pengaturan/salinan-drive/kembali` dan
  `https://<domainmu>/masuk/google/kembali`.

## Memperbarui

```bash
docker compose pull
docker compose up -d
```

Perubahan basis data dijalankan otomatis saat aplikasi menyala. Buat
cadangan dulu sebelum memperbarui. Daftar versi ada di
[halaman rilis](https://github.com/agungmyid-git/rapikas/releases).

## Berhenti dan menghapus

- Berhenti sementara: `docker compose stop`.
- Menghapus aplikasi **beserta seluruh data**:
  `docker compose down -v`. **Tidak bisa dibatalkan.**
  [Unduh semua data](/kelola/unduh-data/) dulu.

## Lisensi dan dukungan

RapiKas berlisensi **AGPL-3.0** dengan syarat tambahan atribusi: baris
"© dikembangkan oleh agung.my.id" dan tautan **Beri Dukungan** wajib tetap
tampil. Rinciannya di [Lisensi dan dukungan](/pasang/lisensi/).
