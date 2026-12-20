// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	// Alamat lengkap dipakai untuk peta situs dan tautan kanonis. Portal
	// RapiKas sendiri berada di rapikas.web.id; dokumentasi sengaja dipisah ke
	// subdomain supaya keduanya tidak berebut satu alamat.
	site: 'https://docs.rapikas.web.id',

	integrations: [
		starlight({
			title: 'RapiKas',

			// Logo menggantikan judul teks: wordmark-nya sudah memuat nama
			// sekaligus tagline, jadi menampilkan keduanya hanya mengulang.
			// Versi terang dipakai di mode gelap, sebab birunya terlalu pekat
			// di atas latar navy.
			logo: {
				light: './src/assets/rapikas-penuh.png',
				dark: './src/assets/rapikas-penuh-terang.png',
				replacesTitle: true,
			},

			favicon: '/favicon.png',

			head: [
				{
					tag: 'link',
					attrs: { rel: 'apple-touch-icon', href: '/favicon-180.png' },
				},
			],

			customCss: ['./src/styles/rapikas.css'],
			components: {
				SocialIcons: './src/components/SocialIcons.astro',
				Footer: './src/components/Footer.astro',
			},

			description:
				'Pembukuan SAK EMKM untuk UMKM Indonesia. Catat kas, jualan, dan stok; ' +
				'laporan keuangan dan PPh Final 0,5% tersusun sendiri.',

			// Bahasa Indonesia sebagai satu-satunya bahasa, bukan terjemahan dari
			// bahasa Inggris. Yang memakai RapiKas adalah pelaku UMKM Indonesia,
			// dan istilah akuntansinya pun istilah Indonesia.
			defaultLocale: 'root',
			locales: {
				root: { label: 'Bahasa Indonesia', lang: 'id' },
			},

			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/agungmyid-git/rapikas-docs',
				},
			],

			sidebar: [
				{
					label: 'Kenalan',
					items: [
						{ label: 'Apa itu RapiKas?', slug: 'kenalan/apa-itu-rapikas' },
						{ label: 'Untuk siapa', slug: 'kenalan/untuk-siapa' },
						{ label: 'Mulai dari mana', slug: 'kenalan/mulai-dari-mana' },
						{ label: 'Istilah yang dipakai', slug: 'kenalan/istilah' },
						{ label: 'Keamanan dan privasi data', slug: 'kenalan/privasi', badge: { text: 'Penting', variant: 'caution' } },
						{ label: 'Yang baru', slug: 'kenalan/yang-baru', badge: { text: 'Des 2026', variant: 'tip' } },
					],
				},
				{
					label: 'Menyiapkan usaha',
					items: [
						{ label: 'Membuat usaha', slug: 'siap/membuat-usaha' },
						{ label: 'Profil dan logo', slug: 'siap/profil-usaha' },
						{ label: 'Bagan akun', slug: 'siap/bagan-akun' },
						{ label: 'Tempat uang', slug: 'siap/akun-kas' },
						{ label: 'Barang dan kontak', slug: 'siap/barang-kontak' },
						{ label: 'Saldo awal', slug: 'siap/saldo-awal' },
						{ label: 'Pengguna dan peran', slug: 'siap/pengguna' },
					],
				},
				{
					label: 'Transaksi harian',
					items: [
						{ label: 'Alur sehari-hari', slug: 'transaksi/alur-harian' },
						{ label: 'Isi dari foto nota', slug: 'transaksi/foto-nota', badge: 'Baru' },
						{ label: 'Penjualan', slug: 'transaksi/penjualan' },
						{ label: 'Pembelian', slug: 'transaksi/pembelian' },
						{ label: 'Kas dan bank', slug: 'transaksi/kas' },
						{ label: 'Pembayaran', slug: 'transaksi/pembayaran' },
						{ label: 'Retur', slug: 'transaksi/retur' },
						{ label: 'Lampiran bukti', slug: 'transaksi/lampiran' },
						{ label: 'Jurnal manual', slug: 'transaksi/jurnal' },
						{ label: 'Membatalkan', slug: 'transaksi/membatalkan' },
					],
				},
				{
					label: 'Persediaan dan aset',
					items: [
						{ label: 'Kartu stok', slug: 'stok/kartu-stok' },
						{ label: 'Opname dan penyesuaian', slug: 'stok/penyesuaian' },
						{ label: 'Aset tetap', slug: 'stok/aset-tetap' },
					],
				},
				{
					label: 'Laporan',
					items: [
						{ label: 'Dasbor', slug: 'laporan/dasbor', badge: 'Baru' },
						{ label: 'Delapan laporan', slug: 'laporan/daftar' },
						{ label: 'Membaca laporan', slug: 'laporan/membaca' },
						{ label: 'Menelusuri angka', slug: 'laporan/menelusuri' },
						{ label: 'Rekonsiliasi bank', slug: 'laporan/rekonsiliasi' },
					],
				},
				{
					label: 'Pajak',
					items: [
						{ label: 'PPh Final 0,5%', slug: 'pajak/pph-final' },
						{ label: 'PPN dan PKP', slug: 'pajak/ppn' },
					],
				},
				{
					label: 'Tutup buku',
					items: [
						{ label: 'Tutup bulan', slug: 'tutup/periode' },
						{ label: 'Tutup tahun', slug: 'tutup/tahun' },
					],
				},
				{
					label: 'Pasang sendiri',
					items: [
						{ label: 'Pasang sendiri', slug: 'pasang/sendiri' },
						{ label: 'Dipasangkan', slug: 'pasang/jasa' },
						{ label: 'Lisensi dan dukungan', slug: 'pasang/lisensi' },
					],
				},
				{
					label: 'Pengelolaan',
					items: [
						{ label: 'Log aktivitas', slug: 'kelola/log' },
						{ label: 'Unduh semua data', slug: 'kelola/unduh-data' },
						{ label: 'Salinan ke Google Drive', slug: 'kelola/salinan-drive' },
						{ label: 'Masuk dengan Google', slug: 'kelola/masuk-google' },
						{ label: 'Cadangan data', slug: 'kelola/cadangan' },
						{ label: 'Kalau ada kendala', slug: 'kelola/kendala' },
					],
				},
			],

			lastUpdated: true,

			editLink: {
				baseUrl: 'https://github.com/agungmyid-git/rapikas-docs/edit/main/',
			},

			pagination: true,
		}),
	],
});
