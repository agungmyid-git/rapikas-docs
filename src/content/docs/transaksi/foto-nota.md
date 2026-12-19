---
title: Isi dari foto nota
description: Memotret nota, kuitansi, bukti transfer, lembar opname, daftar barang, atau label harga supaya formulir terisi sendiri — di formulir mana saja, apa yang terisi, dan batasannya.
---

Hampir setiap formulir pencatatan di RapiKas punya kotak **Isi dari foto
nota** di bagian atasnya. Potret buktinya, dan RapiKas mencoba mengisi
formulirnya untukmu. Fotonya sekaligus tersimpan sebagai
[lampiran](/transaksi/lampiran/), jadi tidak perlu diunggah dua kali.

## Cara pakainya

1. Tekan **Pilih / ambil foto**. Di HP kamu bisa langsung memotret.
2. Tunggu beberapa detik sampai tulisan *Membaca foto…* selesai.
3. Isian yang terisi otomatis ditandai **kuning**.
4. **Periksa yang kuning**, lengkapi yang kosong, lalu simpan.

Kalau ingin membandingkan, buka **Lihat teks yang terbaca** di bawah kotaknya.

## Apa yang terisi di tiap formulir

| Formulir | Yang terisi dari foto |
|---|---|
| [Uang masuk / keluar](/transaksi/kas/#isi-dari-foto-nota) | Jumlah, tanggal, no. bukti, keterangan, pihak terkait, dan "untuk apa" terakhir untuk kontak itu |
| [Transfer kas](/transaksi/kas/#isi-dari-foto-bukti) | Jumlah, tanggal, no. bukti, keterangan — asal dan tujuannya tetap kamu pilih |
| [Pembelian](/transaksi/pembelian/#isi-dari-foto-nota) | Tanggal, no. nota, pemasok, keterangan, dan **baris barang** (nama, jumlah, harga) |
| [Penjualan](/transaksi/penjualan/#isi-dari-foto-nota) | Tanggal, no. pesanan, pelanggan, dan baris barang |
| [Pembayaran](/transaksi/pembayaran/#isi-dari-foto-bukti) | Tanggal, jumlah, referensi, pelanggan/pemasok — jumlahnya langsung dibagikan ke faktur terlama |
| [Jurnal manual](/transaksi/jurnal/#isi-dari-foto-nota) | Tanggal, referensi, keterangan, dan total di debit baris 1 dan kredit baris 2 — akunnya tetap kamu pilih |
| [Retur](/transaksi/retur/#isi-dari-foto-nota-retur) | Tanggal, alasan, dan jumlah barang yang kembali (tidak melebihi sisa yang bisa diretur) |
| [Aset tetap](/stok/aset-tetap/#isi-dari-foto-nota) | Tanggal dan harga perolehan, nama aset (bila notanya berisi satu barang), keterangan |
| [Penyesuaian stok](/stok/penyesuaian/#isi-dari-foto-lembar-opname) | Jumlah fisik barang yang sedang dibuka, tanggal hitung, keterangan |
| [Saldo awal](/siap/saldo-awal/#isi-stok-awal-dari-foto) | Jumlah dan nilai modal stok awal tiap barang yang dikenali |
| [Barang](/siap/barang-kontak/#isi-dari-foto-label) | Nama, harga jual, barcode, dan satuan dari label harga atau kemasan |

Beberapa aturan berlaku di semua formulir:

- **Yang sudah kamu isi tidak ditimpa.** Foto hanya mengisi kolom yang masih
  kosong; baris barang dari foto ditambahkan di bawah baris yang sudah ada.
- **Memilih foto lain** mengganti baris dari foto sebelumnya yang belum kamu
  ubah — tidak menumpuk.
- **Barang dan kontak dicocokkan menurut nama.** Barang yang namanya (atau
  kodenya) cocok dengan daftarmu langsung terpilih; begitu pula pemasok dan
  pelanggan di [kontak](/siap/barang-kontak/).
- **Akun tidak pernah ditebak dari foto.** Yang diusulkan hanya akun yang
  terakhir kamu pakai untuk kontak yang sama ("ingat pemasok/pelanggan").

## Supaya terbaca baik

- Foto **lurus dari atas**, terang, tanpa bayangan tangan.
- Seluruh nota masuk bingkai, latar polos.
- Nota cetak terbaca jauh lebih baik daripada tulisan tangan.
- Struk thermal yang sudah pudar sering terbaca sebagian saja — potret
  secepatnya.

## Batasannya

Pembacaan foto **tidak memakai AI**. Ia mengenali huruf, lalu mencari pola
umum: baris TOTAL, tanggal, nomor nota, dan baris barang berisi jumlah dan
harga. Nomor dikenali bila diawali kata seperti *No.*, *Nota*, *Faktur*,
*Invoice*, *Struk*, *Trx*, atau *Ref* — misalnya `No. Ref: TRX-55821`.
Akibatnya:

- **Angka bisa salah baca** — misalnya 0 terbaca 6, atau titik ribuan hilang.
  Itu sebabnya hasilnya ditandai kuning.
- Faktur dengan tabel rumit atau beberapa kolom sering hanya terbaca sebagian.
- Tanggal di masa depan atau lebih dari setahun lalu diabaikan, karena hampir
  pasti salah baca.

Angka yang salah berarti laporan dan pajak ikut salah. **Selalu periksa
sebelum menyimpan.**

## Privasi

- Foto **dibaca di browsermu sendiri**. Tidak ada foto yang dikirim ke layanan
  pihak ketiga.
- Yang sampai ke server hanya fotonya sebagai lampiran, saat kamu menekan
  simpan — dan disimpan [terenkripsi](/transaksi/lampiran/).
- Pertama kali dipakai, browser mengunduh mesin pembacanya (sekitar 5 MB) dari
  RapiKas sendiri. Sesudahnya tersimpan di browser dan jauh lebih cepat.
- Foto HP yang besar otomatis diperkecil sebelum diunggah.
