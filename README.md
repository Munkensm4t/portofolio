# Alif Daffa: Portfolio (Astro + Tailwind CSS)

Swiss editorial, minimalist portfolio. Stack: Astro 5, Tailwind CSS 4, Lucide icons, Space Grotesk / Inter / JetBrains Mono
(self-hosted via Fontsource), `@astrojs/sitemap`. Animasi memakai CSS + IntersectionObserver (tanpa GSAP, jadi lebih ringan).

## Menjalankan

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # hasil di dist/
npm run preview
```

Butuh Node.js 18.20+ (disarankan 20+).

## Yang WAJIB kamu isi sebelum publikasi

1. `src/data/site.ts`: email, LinkedIn, GitHub, dan `url` (samakan dengan `site` di `astro.config.mjs` serta `public/robots.txt`).
2. `public/resume.pdf`: taruh CV-mu dengan nama ini (tombol Download Resume mengarah ke sini).
3. `src/data/experience.ts`: periksa periode kerja dan **status setiap sertifikasi** (obtained / in-progress / planned).
   Item bertanda `perlu dicek` belum diketahui statusnya, jadi sementara diberi status paling konservatif.
4. `src/data/projects.ts`: teks studi kasus adalah DRAFT. Periksa dan lengkapi (problem, solutions, contributions, results).
   Bagian yang kosong (`[]`) otomatis tidak ditampilkan. Jangan masukkan data rahasia perusahaan atau klien.

Opsional: taruh foto profil di `src/assets/profile.jpg` (atau .png/.webp). Hero akan memakainya otomatis lewat
Astro Assets, menggantikan diagram teknis.

## Struktur

```
src/
  components/   Navbar, Hero, About, Expertise, Projects, Experience, Certifications, Contact (+ visual SVG)
  layouts/      MainLayout.astro (SEO, Open Graph, JSON-LD, animasi, section aktif)
  pages/        index.astro, projects/[slug].astro (studi kasus)
  data/         site.ts, projects.ts, experience.ts
  styles/       global.css (palet warna, tipografi, animasi)
```

## Deploy ke Cloudflare Pages

1. Push proyek ke GitHub.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**, pilih repo.
3. Framework preset: **Astro**, build command `npm run build`, output directory `dist`.
4. Tambahkan domain di **Custom domains**.

## Catatan

- Warna teks sekunder kecil memakai `#666666` (versi lebih gelap dari Neutral Grey `#858585`) agar kontrasnya lolos WCAG AA.
  `#858585` tetap dipakai untuk elemen dekoratif.
- Belum ada gambar Open Graph (`og:image`). Tambahkan file PNG 1200×630 di `public/` dan meta-nya di `MainLayout.astro` jika perlu.
