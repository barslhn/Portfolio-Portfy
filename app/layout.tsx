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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" data-mode="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
