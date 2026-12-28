# Portofolio Fatih Romadlon

Web live: https://mochamad-fatih-romadlon.romadhonfatih8989.workers.dev

Website portofolio (Astro, statis). Bahasa situs: Inggris.

## Jalanin di komputer

```bash
npm install
npm run dev
```

`npm run build` ngecek TypeScript lalu bikin versi jadi di `dist/`. `npm run placeholders` nampilin semua `[ISI: ...]` yang belum diganti.

Foto dan video yang masih punya tanda `[ISI: ...]`, atau belum punya file/link, nggak tampil di web. Begitu datanya lengkap, muncul sendiri.

## Ngisi konten

| Yang diubah | Lokasi |
|---|---|
| Kontak, skill, teks berjalan, testimoni, CV | `src/site.ts` |
| Studi kasus | `src/content/work/*.md` |
| Archive | `src/content/archive/entries.yaml` |
| Video (isi `youtubeId`) | `src/content/videos/videos.yaml` |
| Profil dan timeline | `src/pages/about.astro` |

**Foto studi kasus:** taruh file di `src/assets/`, lalu tambahin `src` di bagian `photos`. Untuk foto utama, isi `cover` dan `coverAlt`.

```yaml
cover: ../../assets/dryer.jpg
coverAlt: Rice dryer inside the BUMDes Margorukun warehouse
photos:
  - { src: ../../assets/dryer.jpg, alt: Finished rice dryer, caption: The dryer after its first trial }
```

**CV:** taruh PDF di `public/`, lalu isi `cv: '/nama-file.pdf'` di `src/site.ts`. Tombol download muncul otomatis.

## Proyek rahasia

Isi `ndaMode` di studi kasus: `public`, `process-only`, `sanitised`, `password-gated`, atau `spec-work`. Mode ini cuma ngatur tampilan website. **Repo ini publik**, jadi jangan pernah nulis data rahasia di file mana pun.

## Font Korplex

H1 memakai Korplex, yang lisensinya cuma untuk pemakaian pribadi dan nggak boleh dipublikasikan ulang. File `public/fonts/korplex.woff2` sengaja nggak ada di repo. Tanpa file itu, H1 otomatis memakai Gantari.

## Online-kan

Hosting: Cloudflare Workers (static assets), nyambung ke repo ini lewat Workers Builds. Setelannya ada di `wrangler.jsonc`, dan `name` di situ harus sama dengan nama project di dashboard Cloudflare. Production branch: `claude/lucid-knuth-gnuxg5`. Deploy command: `npx wrangler deploy`.

Versi Node diambil dari `.node-version`. Alamat web buat sitemap dan preview link ditulis di `astro.config.mjs`, jadi ganti di situ kalau alamatnya berubah.

`netlify.toml` masih dipakai hosting lama di Netlify.

Peta: Natural Earth (public domain). Font isi: Gantari (OFL).
