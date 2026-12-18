---
title: Bagan akun
description: Daftar akun bawaan SAK EMKM di RapiKas, cara menambah akun sendiri, dan aturan yang menjaganya.
---

Bagan akun adalah daftar "laci" tempat setiap rupiah dicatat. RapiKas
menyiapkannya saat usaha dibuat, jadi kebanyakan usaha tidak perlu menyentuhnya
sama sekali.

Buka lewat **Data › Bagan Akun**.

## Susunan bawaannya

Delapan kelompok utama, dengan kode berformat `kelompok-nomor`:

| Kode | Kelompok | Contoh isinya |
|---|---|---|
| `1` | **Aset** | Kas, Bank, Piutang Usaha, Persediaan, Peralatan |
| `2` | **Kewajiban** | Utang Usaha, Utang Pajak, Utang Gaji |
| `3` | **Ekuitas** | Modal Pemilik, Prive, Saldo Laba |
| `4` | **Pendapatan** | Penjualan, Retur Penjualan, Pendapatan Jasa |
| `5` | **Beban Pokok Penjualan** | Harga Pokok Penjualan, Ongkos Angkut Pembelian |
| `6` | **Beban Operasional** | Gaji, Sewa, Listrik, Penyusutan, Iklan |
| `7` | **Pendapatan dan Beban Lain** | Bunga bank, pendapatan di luar usaha pokok |
| `8` | **Pajak Penghasilan** | Beban PPh Final |

Beberapa akun yang paling sering dipakai:

| Kode | Akun |
|---|---|
| `1-1101` | Kas |
| `1-1201` | Bank |
| `1-1202` | Dompet Digital |
| `1-1301` | Piutang Usaha |
| `1-1401` | Persediaan Barang Dagang |
| `2-1101` | Utang Usaha |
| `3-1101` | Modal Pemilik |
| `3-1201` | Prive |
| `4-1101` | Penjualan |
| `5-1101` | Harga Pokok Penjualan |
| `6-1105` | Beban Penyusutan |
| `6-1111` | Beban Selisih Persediaan |
| `8-1101` | Beban Pajak Penghasilan Final |

## Akun induk dan akun detail

Akun disusun bertingkat. `1` (Aset) adalah induk dari `1-1` (Aset Lancar), yang
menjadi induk dari `1-1101` (Kas).

**Transaksi hanya boleh dicatat ke akun detail** — akun paling bawah yang tidak
punya anak. Akun induk hanya menjumlahkan anak-anaknya di laporan.

## Menambah akun sendiri

Kamu boleh merinci akun bawaan. Misalnya memecah Beban Pemasaran menjadi iklan
media sosial dan brosur cetak:

1. **Bagan Akun › Tambah**
2. Pilih **induk** — kelompok tempat akun baru itu berada
3. Isi **kode** dan **nama**
4. Tentukan **saldo normal**: debit untuk aset dan beban, kredit untuk
   kewajiban, ekuitas, dan pendapatan

Kalau ragu soal saldo normal, ikuti induknya — anak hampir selalu sama dengan
induknya.

## Yang tidak bisa dilakukan, dan sebabnya

**Akun yang sudah dipakai transaksi tidak bisa dihapus**, hanya dinonaktifkan.
Menghapusnya akan membuat jurnal lama menunjuk ke akun yang tidak ada, dan
laporan tahun lalu berubah diam-diam.

**Akun sistem tidak bisa diubah sembarangan.** Beberapa akun — Kas, Piutang
Usaha, Persediaan, Harga Pokok Penjualan, dan sejenisnya — dipakai langsung
oleh modul penjualan dan pembelian. Akun-akun itu ditandai sebagai akun sistem.

## Akun bawaan tiap modul

**Pengaturan › Akun bawaan** menentukan akun mana yang dipakai otomatis oleh
setiap modul: akun mana yang bertambah saat faktur kredit terbit, akun mana
yang menampung harga pokok saat barang terjual, dan seterusnya.

Modul memanggil akun lewat pengaturan ini, bukan mencarinya berdasarkan kode.
Itu sebabnya kamu boleh menata ulang bagan akun tanpa mematahkan penerbitan
faktur — asalkan pengaturan akun bawaannya ikut disesuaikan.

Kalau kamu tidak pernah mengubah bagan akun, bagian ini tidak perlu disentuh.
