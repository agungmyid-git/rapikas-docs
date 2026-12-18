# Dokumentasi RapiKas

Sumber situs [docs.rapikas.web.id](https://docs.rapikas.web.id) — panduan
pemakaian RapiKas, portal pembukuan SAK EMKM untuk UMKM Indonesia.

Portalnya sendiri ada di [rapikas.web.id](https://rapikas.web.id); kodenya di
repositori terpisah dan tertutup. Repositori ini memuat dokumentasinya saja,
tanpa kode aplikasi dan tanpa data usaha mana pun.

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
