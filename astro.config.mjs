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
					],
				},
				{
					label: 'Pakai sehari-hari',
					items: [
						{ label: 'Menyiapkan usaha', slug: 'pakai/menyiapkan-usaha' },
						{ label: 'Mencatat transaksi', slug: 'pakai/mencatat-transaksi' },
						{ label: 'Stok barang', slug: 'pakai/stok-barang' },
						{ label: 'Mengundang orang', slug: 'pakai/mengundang-orang' },
					],
				},
				{
					label: 'Pembukuan',
					items: [
						{ label: 'Laporan keuangan', slug: 'pembukuan/laporan-keuangan' },
						{ label: 'Tutup buku', slug: 'pembukuan/tutup-buku' },
					],
				},
				{
					label: 'Pajak',
					items: [{ label: 'PPh Final 0,5%', slug: 'pajak/pph-final' }],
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
