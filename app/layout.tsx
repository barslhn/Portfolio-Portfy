import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://barisilhan.vercel.app";

export const metadata: Metadata = {
  title: "Barış İlhan | Junior Full-Stack Developer",
  description:
    "Barış İlhan'ın Next.js, NestJS, TypeScript, PostgreSQL ve Docker odaklı kişisel portföyü; deneyim, sertifikalar, GitHub projeleri ve iletişim bilgileri.",
  keywords: [
    "Barış İlhan",
    "Baris Ilhan",
    "Junior Full-Stack Developer",
    "Full Stack Developer",
    "Next.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "Docker",
    "Portfolio",
  ],
  authors: [{ name: "Barış İlhan", url: siteUrl }],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  openGraph: {
    title: "Barış İlhan | Portfolio",
    description:
      "Backend ve full-stack geliştirme odağındaki deneyimler, sertifikalar, GitHub projeleri ve iletişim bilgileri.",
    url: siteUrl,
    siteName: "Barış İlhan Portfolio",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/baris.jpg",
        width: 800,
        height: 800,
        alt: "Barış İlhan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barış İlhan | Junior Full-Stack Developer",
    description: "Junior full-stack developer portfolio featuring Standup Platform.",
    images: ["/baris.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111721" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
};

const bootstrap = `(() => {
  const query = new URLSearchParams(location.search);
  const getPreference = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const mode = query.get("mode") || getPreference("baris-portfolio-mode") || getPreference("theme");
  document.documentElement.dataset.mode = mode === "light" ? "light" : "dark";

  const navigation = performance.getEntriesByType("navigation")[0];
  const isReload = navigation ? navigation.type === "reload" : performance.navigation?.type === 1;
  if (!isReload) return;
  const previousRestoration = history.scrollRestoration;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (/^#(?:project|experience|skills|certificates|contact)$/.test(location.hash)) {
    history.replaceState(history.state, "", location.pathname + location.search);
  }
  const reset = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const app = document.getElementById("app");
    if (app) app.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };
  document.addEventListener("DOMContentLoaded", reset, { once: true });
  window.addEventListener("pageshow", () => {
    requestAnimationFrame(() => {
      reset();
      if (previousRestoration) history.scrollRestoration = previousRestoration;
    });
  }, { once: true });
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" data-mode="dark" suppressHydrationWarning>
      <head>
        <script id="portfolio-bootstrap" dangerouslySetInnerHTML={{ __html: bootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
