# Website Portofolio (Astro)

## Menjalankan di komputer

```bash
npm install
npm run dev      # buka http://localhost:4321
npm run build    # hasil build ada di folder dist/
```

Butuh Node.js 18.20+ (disarankan 20+).

## Mengedit isi

Semua teks ada di `src/data/site.ts`: nama, tagline, email, tautan, pengalaman, proyek, pendidikan, dan keahlian.
Ganti email, tautan GitHub/LinkedIn, dan proyek contoh dengan datamu sendiri.
Untuk tombol "Unduh CV", taruh file `cv.pdf` di folder `public/`.

Warna dan tampilan ada di `src/styles/global.css` (mode gelap otomatis mengikuti pengaturan perangkat).

## Deploy gratis ke Cloudflare Pages

1. Push proyek ini ke repo GitHub.
2. Di dash.cloudflare.com buka **Workers & Pages → Create → Pages → Connect to Git**, lalu pilih repo.
3. Isi pengaturan build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Klik **Save and Deploy**. Setiap `git push` berikutnya akan otomatis ter-deploy.
5. Untuk domain sendiri: **Custom domains → Set up a custom domain**.

## Alternatif: GitHub Pages

Di `astro.config.mjs` tambahkan `site` dan `base` (lihat komentar di file), lalu aktifkan GitHub Pages
dengan sumber **GitHub Actions** di pengaturan repo dan gunakan workflow resmi Astro:
https://docs.astro.build/en/guides/deploy/github/
