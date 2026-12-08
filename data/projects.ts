export type Project = {
  slug: string;
  title: string;
  url: string;
  description: string;
  tech: string[];
  /** Opsional: taruh gambar di /public/projects/ lalu isi, mis. "/projects/snaptiktok.png" */
  thumbnail?: string;
};

// Tambah proyek baru cukup dengan menambah objek di array ini.
export const projects: Project[] = [
  {
    slug: "snaptiktok",
    title: "SnapTikTok",
    url: "https://www.snaptiktok.my.id/",
    description: "Platform berbasis web untuk membantu pengguna memproses tautan video TikTok dan menyediakan pilihan unduhan sesuai fitur yang tersedia.",
    tech: ["Express", "Web Development"],
    thumbnail: "/projects/snaptiktok.jpg",
  },
  {
    slug: "snapinsta",
    title: "SnapInsta",
    url: "https://www.snapinsta.my.id/",
    description: "Platform berbasis web untuk memproses tautan Instagram dan menyediakan fitur pengunduhan media sesuai layanan yang tersedia.",
    tech: ["Express", "Web Development"],
    thumbnail: "/projects/snapinsta.jpg",
  },
  {
    slug: "snapfb",
    title: "SnapFB",
    url: "https://www.snapfb.my.id/",
    description: "Platform berbasis web untuk membantu pengguna memproses tautan video Facebook dan menyediakan pilihan pengunduhan video MP4 HD serta ekstraksi audio MP3.",
    tech: ["Express", "Web Development"],
    thumbnail: "/projects/snapfb.jpg",
  },
];
