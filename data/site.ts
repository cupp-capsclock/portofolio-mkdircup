export const site = {
  name: "Muh. Dedy Yusuf",
  brand: "MkdirCup",
  headline: "Student Developer & Web Developer",
  tagline: "Building digital experiences through creativity and code.",
  github: "https://github.com/cupp-capsclock/",
  githubUser: "MkdirCup",
  githubHandle: "cupp-capsclock",
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  // URL utama website (dipakai untuk sitemap, robots, canonical, Open Graph)
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.mkdircupfolio.my.id").replace(/\/$/, ""),
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "GitHub", href: "#github" },
    { label: "Contact", href: "#contact" },
  ],
  info: [
    ["Name", "Muh. Dedy Yusuf"],
    ["Education", "SMK Karya Bhakti Brebes"],
    ["Major", "Teknik Komputer dan Jaringan"],
    ["Location", "Brebes, Indonesia"],
    ["Focus", "Web Development"],
  ] as [string, string][],
};
