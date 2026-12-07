<div align="center">

<img src="./public/logo/mc.png" alt="MkdirCup" width="120" />

# MkdirCup Portfolio

Website portofolio **Muh. Dedy Yusuf (MkdirCup)** — Student Developer & Web Developer.<br />
*Building digital experiences through creativity and code.*

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

[Live Demo](https://LINK_PORTOFOLIO) · [GitHub](https://github.com/cupp-capsclock/) · [Laporkan Bug](https://github.com/cupp-capsclock/REPO/issues)

</div>

---

## Overview

Portofolio satu halaman yang menampilkan profil, proyek, dan kontak. Dibangun dengan Next.js App Router, dengan fokus pada animasi halus, tampilan minimalis hitam-putih, dan kenyamanan di perangkat mobile.

**Sections:** Home · About · Projects · GitHub · Contact

## Features

- ✨ Animasi intro, text reveal, image reveal, dan stagger saat scroll
- 🧈 Smooth scroll dengan Lenis dan indikator progres scroll
- 🌗 Tema **Dark / Light / System** yang tersimpan di perangkat
- 🖱️ Custom cursor interaktif
- 🗂️ Kartu proyek dengan modal detail dan thumbnail
- 💬 Panel kontak mengambang (GitHub, email, halaman kontak)
- 🔍 SEO siap pakai: metadata, Open Graph, Twitter Card, dan theme color
- 📱 Responsif dengan area sentuh yang nyaman

## Tech Stack

<div align="center">

<img src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,nodejs,git,github,vercel&theme=dark" alt="Tech Stack" />

</div>

| Kategori | Teknologi |
|---|---|
| Framework | Next.js 15, React 19 |
| Bahasa | TypeScript |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer |
| Animasi | Framer Motion, Lenis |
| Ikon | Lucide React |
| Font | Space Grotesk, Inter (`next/font`) |

## Featured Projects

| Proyek | Deskripsi | Teknologi |
|---|---|---|
| [**SnapTikTok**](https://www.snaptiktok.my.id/) | Platform web untuk memproses tautan video TikTok dan menyediakan pilihan unduhan | Express, Web Development |
| [**SnapInsta**](https://www.snapinsta.my.id/) | Platform web untuk memproses tautan Instagram dan menyediakan fitur unduh media | Express, Web Development |

## Getting Started

**Prasyarat:** Node.js 18.18 atau lebih baru.

```bash
# clone repository
git clone https://github.com/cupp-capsclock/REPO.git
cd REPO

# install dependencies
npm install

# jalankan mode development
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Membuat build production |
| `npm run start` | Menjalankan hasil build |
| `npm run lint` | Memeriksa kualitas kode |

## Environment Variables

Salin `.env.example` menjadi `.env.local`:

```bash
cp .env.example .env.local
```

| Variabel | Keterangan |
|---|---|
| `NEXT_PUBLIC_EMAIL` | Opsional. Email kontak; kosongkan jika tidak ingin ditampilkan |
| `NEXT_PUBLIC_SITE_URL` | URL website untuk metadata dan Open Graph |

## Kustomisasi

- **Tambah proyek:** edit `data/projects.ts`, tambahkan objek baru ke array `projects`. Thumbnail opsional dari `public/projects/`.
- **Ubah profil dan navigasi:** edit `data/site.ts`.
- **Warna tema:** atur variabel CSS di `app/globals.css`.

## Project Structure

```text
.
├── app/            # Layout, halaman utama, ikon, dan gaya global
├── components/     # Hero, About, Projects, Github, Contact, Navbar, dll.
├── data/           # site.ts (profil) dan projects.ts (daftar proyek)
├── lib/            # Helper scroll, motion, dan logo
├── public/         # Foto profil, logo, dan thumbnail proyek
├── tailwind.config.ts
└── next.config.mjs
```

## Deployment

1. Push repository ke GitHub
2. Import proyek di [Vercel](https://vercel.com)
3. Isi environment variables, lalu klik **Deploy**

Tanpa konfigurasi tambahan.

## Contact

[![GitHub](https://img.shields.io/badge/GitHub-cupp--capsclock-181717?style=for-the-badge&logo=github)](https://github.com/cupp-capsclock/)

---

<div align="center">

Dibuat dengan ☕ oleh **MkdirCup** · Brebes, Indonesia

</div>
