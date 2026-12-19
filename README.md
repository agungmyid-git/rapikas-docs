# Dokumentasi RapiKas

[![Beri Dukungan di Saweria](https://img.shields.io/badge/%E2%99%A5%20Beri%20Dukungan-Saweria-ec4899?style=for-the-badge)](https://saweria.co/agungmyid)
[![Kode RapiKas](https://img.shields.io/badge/Kode-agungmyid--git%2Frapikas-024C9D?style=for-the-badge)](https://github.com/agungmyid-git/rapikas)

Sumber situs [docs.rapikas.web.id](https://docs.rapikas.web.id) — panduan
pemakaian RapiKas, portal pembukuan SAK EMKM untuk UMKM Indonesia.

Portalnya sendiri ada di [rapikas.web.id](https://rapikas.web.id). RapiKas
adalah perangkat lunak bebas (AGPL-3.0); kodenya di
[agungmyid-git/rapikas](https://github.com/agungmyid-git/rapikas).
Repositori ini memuat dokumentasinya saja, tanpa data usaha mana pun.

## Menjalankan di komputer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # hasilnya di dist/
```

## Menyunting

Tiap halaman satu berkas Markdown di `src/content/docs/`. Susunan menu
sampingnya diatur di `astro.config.mjs`.

Setiap commit ke `main` diterbitkan sendiri oleh GitHub Actions.

Dibangun dengan [Starlight](https://starlight.astro.build).

## Dukung RapiKas

RapiKas dan dokumentasinya dibagikan cuma-cuma sebagai kontribusi sosial untuk
UMKM Indonesia. Kalau bermanfaat, dukung pengembangannya:

[![Beri Dukungan di Saweria](https://img.shields.io/badge/%E2%99%A5%20Beri%20Dukungan-Saweria-ec4899?style=for-the-badge)](https://saweria.co/agungmyid)

Hak cipta © 2026 [agung.my.id](https://agung.my.id).
