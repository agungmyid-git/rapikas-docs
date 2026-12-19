---
title: Keamanan dan privasi data
description: Di mana data pembukuanmu disimpan, bagaimana dijaga, siapa bertanggung jawab atas apa, dan apa yang harus kamu lakukan sendiri.
---

:::caution[Baca sebelum mulai mencatat]
Pembukuan berisi hal-hal yang sensitif: nomor rekening, NPWP, nama dan kontak
pelanggan, harga beli, foto nota. Halaman ini menjelaskan apa yang dijaga
RapiKas, dan — sama pentingnya — **apa yang tetap menjadi tanggung jawabmu**.
:::

## Siapa bertanggung jawab atas apa

Menurut UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP):

- **Usahamu adalah pengendali data** untuk semua data pribadi yang kamu catat
  di pembukuan — pelanggan, pemasok, karyawan. Kamu yang memutuskan data apa
  yang dicatat dan untuk apa, jadi kamu yang wajib memastikan data itu
  diperoleh secara sah.
- **RapiKas adalah prosesor**: menyimpan dan mengolah data itu hanya untuk
  menjalankan pembukuanmu, tidak untuk hal lain.
- Untuk **data akunmu sendiri** (nama, surel, telepon, kata sandi, dan akun
  Google bila kamu [menautkannya](/kelola/masuk-google/)), RapiKas yang
  menjadi pengendali.

Rinciannya ada di [Kebijakan Privasi](https://rapikas.web.id/privasi) dan
[Ketentuan Layanan](https://rapikas.web.id/ketentuan), yang kamu setujui
saat mendaftar.

## Di mana data disimpan

| Apa | Di mana | Keadaan |
|---|---|---|
| Pembukuan dan lampiran | Server di **Prancis (Uni Eropa)** | Satu basis data dan satu folder lampiran per usaha, terpisah dari usaha lain |
| Nomor rekening dan NPWP | Di dalam basis data yang sama | **Terenkripsi** |
| Lampiran (foto nota, faktur, rekening koran) | Folder lampiran usahamu | **Terenkripsi** |
| Cadangan harian | Google Drive pengelola | **Terenkripsi** (AES-256); disimpan 90 hari |
| Salinan yang kamu unduh | Perangkatmu | **Tidak terenkripsi** — tanggung jawabmu |
| [Salinan ke Google Drive](/kelola/salinan-drive/) (pilihan) | Google Drive **milikmu** | **Tidak terenkripsi** — dijaga akun Google-mu |

Karena servernya di luar Indonesia, datamu ditransfer ke luar negeri — ke
wilayah yang tunduk pada GDPR, aturan pelindungan data Uni Eropa yang setara
atau lebih ketat dari UU PDP. Persetujuan atas hal ini bagian dari pendaftaran.

## Yang dijaga RapiKas

- **Koneksi selalu HTTPS.** Data yang lewat internet tidak bisa disadap.
- **Basis data tidak terbuka ke internet**, hanya bisa dicapai aplikasi itu
  sendiri.
- **Setiap usaha terpisah.** Pengguna satu usaha tidak bisa melihat usaha lain.
- **Lampiran dienkripsi.** Foto nota, faktur, dan rekening koran tersimpan
  sebagai berkas terenkripsi; hanya terbuka saat kamu melihatnya lewat
  RapiKas atau [mengunduh semua data](/kelola/unduh-data/).
- **Nomor rekening dan NPWP dienkripsi** di dalam basis data. Salinan basis
  data yang bocor tidak memperlihatkannya.
- **Cadangan dienkripsi sebelum meninggalkan server**, dan kunci pembukanya
  tidak disimpan di server maupun di Google. Siapa pun yang membobol salah
  satunya tetap tidak bisa membaca cadangan.
- **Hak akses menurut peran** — lihat [Pengguna dan peran](/siap/pengguna/) —
  dan setiap perubahan tercatat di [Jejak Aktivitas](/kelola/log/).
- **Foto nota dibaca di browsermu.** Fitur [isi dari foto nota](/transaksi/foto-nota/)
  di semua formulir tidak memakai AI dan tidak mengirim foto ke layanan pihak
  ketiga.
- **Percobaan masuk berulang dibatasi**, untuk menahan penebakan kata sandi.
- **Kata sandi disimpan sebagai hash.** Pengelola pun tidak bisa melihatnya.

RapiKas **tidak menjual atau membagikan** datamu, tidak memasang iklan, dan
tidak memakai pelacak pihak ketiga.

## Yang tetap tanggung jawabmu

Kebocoran paling sering terjadi bukan di server, tetapi di sisi pengguna:

1. **Kata sandi yang kuat dan tidak dipakai di tempat lain.** Kalau kata sandi
   yang sama bocor dari situs lain, pembukuanmu ikut terbuka.
2. **Beri akses seperlunya.** Kasir cukup peran *kasir*; orang yang hanya
   perlu melihat laporan cukup *pelihat*. Cabut akses orang yang sudah tidak
   bekerja denganmu — lihat [Pengguna dan peran](/siap/pengguna/).
3. **Jangan berbagi satu akun beramai-ramai.** Undang tiap orang dengan
   akunnya sendiri, supaya Jejak Aktivitas tahu siapa melakukan apa.
4. **Simpan baik-baik berkas yang kamu unduh.** Hasil
   [Unduh semua data](/kelola/unduh-data/) dan laporan yang dicetak ke PDF
   berisi data polos. Jangan dikirim lewat grup percakapan.
5. **Keluar dari perangkat bersama**, dan jangan centang "Ingat saya" di
   komputer yang dipakai orang lain.
6. **Catat data pelanggan yang memang perlu saja.** Untuk penjualan tunai
   eceran, nama pembeli umumnya tidak perlu dicatat.

## Datamu tetap milikmu

- **Ambil semuanya kapan saja** lewat [Unduh semua data](/kelola/unduh-data/):
  CSV untuk Excel atau Google Sheets beserta seluruh lampiran. Simpan
  salinannya sendiri dan olah sesukamu.
- **Salinan otomatis ke Google Drive-mu** lewat
  [Salinan ke Google Drive](/kelola/salinan-drive/), mingguan atau bulanan.
  RapiKas hanya mendapat izin atas berkas yang dibuatnya sendiri.
- **Pasang sendiri.** Mau data sama sekali tidak keluar dari mesinmu?
  RapiKas perangkat lunak bebas — [pasang sendiri](/pasang/sendiri/) di
  laptop atau servermu, atau minta [dipasangkan](/pasang/jasa/).
- **Tutup pembukuan** kapan saja dari *Pengaturan › Profil Usaha*.
- **Minta penghapusan permanen** lewat [kontak privasi](#kontak-privasi). Ingat, aturan pajak
  mewajibkan pembukuan disimpan 10 tahun — unduh dulu sebelum meminta
  dihapus.

## Kalau terjadi kebocoran

Kalau ada kegagalan pelindungan data yang menyangkut usahamu, pengelola
memberi tahu pemilik usaha **paling lambat 3 × 24 jam** sejak mengetahuinya:
data apa yang terdampak, kapan, apa yang sudah dilakukan, dan apa yang perlu
kamu lakukan — termasuk memberi tahu pelangganmu bila data mereka ikut
terdampak, karena sebagai pengendali data, kewajiban itu ada padamu.

Kalau kamu **menduga** ada yang tidak beres — misalnya ada perubahan di Jejak
Aktivitas yang tidak dikenali — ganti kata sandi, cabut akses yang
mencurigakan, lalu kirim surel ke
[rapikas@agung.my.id](mailto:rapikas@agung.my.id).

## Kontak privasi

Pertanyaan soal data, permintaan penghapusan, atau laporan dugaan kebocoran:
**[rapikas@agung.my.id](mailto:rapikas@agung.my.id)**. Permintaan penghapusan
harus dikirim dari alamat surel pemilik usaha yang terdaftar, supaya tidak ada
orang lain yang bisa meminta datamu dihapus.
