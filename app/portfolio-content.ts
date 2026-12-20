export type Theme = "dark" | "light";
export type Locale = "tr" | "en";
export type LocalizedText = Record<Locale, string>;
type CertificateItem = { date: string; title: LocalizedText; issuer: LocalizedText; file: string };

export const PROFILE = {
  name: "Barış İlhan",
  email: "barslhn@gmail.com",
  phoneDisplay: "+90 531 562 2362",
  phoneHref: "tel:+905315622362",
  location: {
    tr: "İstanbul, Türkiye",
    en: "Istanbul, Türkiye",
  },
  linkedin: "https://www.linkedin.com/in/baris-ilhan",
  github: "https://github.com/barslhn",
  cv: {
    tr: "/cv/baris-ilhan-cv-tr.pdf",
    en: "/cv/baris-ilhan-cv-en.pdf",
  },
} as const;

export const GITHUB_USERNAME = "barslhn";
export const NAV_IDS = ["about", "experience", "skills", "certificates", "projects", "contact"] as const;
export const TEXT = {
  "tr": {
    "nav": [
      "Hakkımda",
      "Deneyim",
      "Yetenekler",
      "Sertifikalar",
      "Projeler",
      "İletişim"
    ],
    "heroRole": "Junior Full-Stack Geliştirici",
    "heroSummary": "Bilgisayar Programcılığı ön lisans mezunuyum. Next.js ve NestJS ile web uygulamaları geliştiriyorum; özellikle API, veri tabanı ve yetkilendirme tarafına odaklanıyorum. Standup Platform’u Docker Compose ve Nginx kullanarak Google Cloud’da yayına aldım.",
    "primaryCta": "GitHub",
    "secondaryCta": "LinkedIn",
    "cvCta": "Türkçe CV’yi indir",
    "educationTitle": "Eğitim",
    "languageTitle": "Yabancı Dil",
    "languageName": "İngilizce",
    "languageLevel": "B2",
    "experienceTitle": "Akademi Deneyimi ve Staj",
    "skillsTitle": "Teknik Yetkinlikler",
    "certificatesTitle": "Kurs ve Sertifikalar",
    "certificateAction": "İndir",
    "projectsTitle": "Öne Çıkan Proje",
    "projectsAll": "Tüm Repolar",
    "projectsOpen": "GitHub’da Aç",
    "contactTitle": "İletişim"
  },
  "en": {
    "nav": [
      "About",
      "Experience",
      "Skills",
      "Certificates",
      "Projects",
      "Contact"
    ],
    "heroRole": "Junior Full-Stack Developer",
    "heroSummary": "I hold an associate degree in Computer Programming and build web applications with Next.js and NestJS, with a focus on APIs, databases, and access control. I deployed Standup Platform to Google Cloud using Docker Compose and Nginx.",
    "primaryCta": "GitHub",
    "secondaryCta": "LinkedIn",
    "cvCta": "Download English CV",
    "educationTitle": "Education",
    "languageTitle": "Foreign Language",
    "languageName": "English",
    "languageLevel": "B2",
    "experienceTitle": "Academy Training & Internship",
    "skillsTitle": "Technical Skills",
    "certificatesTitle": "Courses & Certificates",
    "certificateAction": "Download",
    "projectsTitle": "Featured Project",
    "projectsAll": "All Repositories",
    "projectsOpen": "View on GitHub",
    "contactTitle": "Contact"
  }
};

export const EDUCATION = [
  {
    "date": "2025",
    "title": {
      "tr": "Bilgisayar Programcılığı (Ön Lisans)",
      "en": "Associate Degree in Computer Programming"
    },
    "school": {
      "tr": "Kapadokya Üniversitesi",
      "en": "Cappadocia University"
    }
  }
];

export const EXPERIENCES = [
  {
    "period": {
      "tr": "Kasım 2025 – Nisan 2026",
      "en": "Nov 2025 – Apr 2026"
    },
    "role": {
      "tr": "Full-Stack Geliştirme Programı",
      "en": "Full-Stack Development Program"
    },
    "company": "Neon Apps Academy",
    "bullets": {
      "tr": [
        "NestJS, PostgreSQL ve Drizzle ORM ile REST API’ler geliştirdim; veri doğrulama ve hata yönetimi üzerinde çalıştım.",
        "Next.js, React ve TypeScript ile arayüz ve form bileşenleri geliştirdim; React Hook Form ve Zod kullandım."
      ],
      "en": [
        "Built REST APIs with NestJS, PostgreSQL, and Drizzle ORM and worked on data validation and error handling.",
        "Built UI and form components with Next.js, React, and TypeScript, using React Hook Form and Zod."
      ]
    }
  },
  {
    "period": {
      "tr": "Ağustos 2025 – Eylül 2025",
      "en": "Aug 2025 – Sep 2025"
    },
    "role": {
      "tr": "Yazılım Stajyeri",
      "en": "Software Development Intern"
    },
    "company": "Transay",
    "bullets": {
      "tr": [
        "Java ve Python ile küçük ölçekli backend uygulamaları üzerinde çalıştım.",
        "Veri tabanı işlemleri için SQL sorguları yazdım."
      ],
      "en": [
        "Worked on small backend applications using Java and Python.",
        "Wrote SQL queries for database operations."
      ]
    }
  }
];

export const SKILL_GROUPS = [
  {
    "title": {
      "tr": "Backend ve API",
      "en": "Backend & APIs"
    },
    "items": [
      "Node.js",
      "NestJS",
      "TypeScript",
      "REST API",
      "JWT",
      "Swagger / OpenAPI",
      "Socket.IO"
    ]
  },
  {
    "title": {
      "tr": "Veri Katmanı",
      "en": "Data Layer"
    },
    "items": [
      "PostgreSQL",
      "SQL",
      "Drizzle ORM",
      "Redis"
    ]
  },
  {
    "title": {
      "tr": "Frontend",
      "en": "Frontend"
    },
    "items": [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Zustand",
      "React Hook Form",
      "Zod"
    ]
  },
  {
    "title": {
      "tr": "Araçlar ve Dağıtım",
      "en": "Tools & Deployment"
    },
    "items": [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Docker Compose",
      "Google Cloud",
      "Nginx"
    ]
  }
];

export const FEATURED_PROJECT = {
  "name": "Standup Platform",
  "github": "https://github.com/barslhn/Standup-Platform",
  "stack": [
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "Drizzle ORM",
    "Socket.IO",
    "Docker Compose",
    "Next.js"
  ],
  "subtitle": {
    "tr": "Neon Apps Academy · Bitirme Projesi",
    "en": "Neon Apps Academy · Capstone Project"
  },
  "summary": {
    "tr": "Çalışanların günlük güncelleme paylaştığı, yöneticilerin ekip durumunu ve ilerlemeyi engelleyen sorunları takip ettiği web uygulaması.",
    "en": "A web application where employees share daily updates and managers track team progress and blockers."
  },
  "bullets": {
    "tr": [
      "NestJS REST API’sinde iş kurallarını servis katmanına, veri erişimini Drizzle ORM kullanan repository katmanına ayırdım.",
      "JWT ile kimlik doğrulama ve çalışan/yönetici rolleri için erişim kontrolü uyguladım.",
      "Önceki güncelleme sürümlerini PostgreSQL’de sakladım; engel bildirimlerini Socket.IO ile anlık ilettim.",
      "Uygulamayı Docker Compose ve Nginx ile Google Cloud’a dağıttım; lint, tip kontrolü ve derlemeyi GitHub Actions ile yapılandırdım."
    ],
    "en": [
      "Separated business logic into a service layer and data access into a Drizzle ORM repository layer in the NestJS REST API.",
      "Implemented JWT authentication and role-based access for employees and managers.",
      "Stored previous update versions in PostgreSQL and sent real-time blocker alerts using Socket.IO.",
      "Deployed the application to Google Cloud with Docker Compose and Nginx, and configured linting, type checks, and builds with GitHub Actions."
    ]
  }
};

export const CERTIFICATES: CertificateItem[] = [
  { date: "03/2026", title: { tr: "Docker Temelleri", en: "Docker Fundamentals" }, issuer: { tr: "BTK Akademi", en: "BTK Academy" }, file: "/certificates/docker_temelleri.pdf" },
  { date: "11/2025", title: { tr: "API ve API Testi", en: "API and API Testing" }, issuer: { tr: "BTK Akademi", en: "BTK Academy" }, file: "/certificates/api-test-btk.pdf" },
  { date: "11/2025", title: { tr: "SQL ile Veritabanı Sorgulama 101", en: "SQL Database Querying 101" }, issuer: { tr: "Turkcell Geleceği Yazanlar", en: "Turkcell Future Writers" }, file: "/certificates/sql-101-turkcell.pdf" },
  { date: "11/2025", title: { tr: "Python Programlama 201", en: "Python Programming 201" }, issuer: { tr: "Turkcell Geleceği Yazanlar", en: "Turkcell Future Writers" }, file: "/certificates/python-201-turkcell.pdf" },
  { date: "11/2025", title: { tr: "Python Programlama 101", en: "Python Programming 101" }, issuer: { tr: "Turkcell Geleceği Yazanlar", en: "Turkcell Future Writers" }, file: "/certificates/python-101-turkcell.pdf" },
  { date: "11/2025", title: { tr: "Java 201 Eğitim Sertifikası", en: "Java 201 Certificate" }, issuer: { tr: "Turkcell Geleceği Yazanlar", en: "Turkcell Future Writers" }, file: "/certificates/java-201-turkcell.pdf" },
  { date: "08/2025", title: { tr: "Java 101 Eğitim Sertifikası", en: "Java 101 Certificate" }, issuer: { tr: "Turkcell Geleceği Yazanlar", en: "Turkcell Future Writers" }, file: "/certificates/java-101-turkcell.pdf" },
  { date: "07/2025", title: { tr: "CSS Eğitimi", en: "CSS Training" }, issuer: { tr: "BTK Akademi", en: "BTK Academy" }, file: "/certificates/css-egitim-btk.pdf" },
  { date: "07/2025", title: { tr: "Microsoft Excel Temel Eğitim Sertifikası", en: "Microsoft Excel Fundamentals" }, issuer: { tr: "BTK Akademi", en: "BTK Academy" }, file: "/certificates/excel-temel-btk.pdf" },
  { date: "11/2024", title: { tr: "Bilgi Güvenliğine Giriş", en: "Introduction to Cybersecurity" }, issuer: { tr: "Cisco Networking Academy", en: "Cisco Networking Academy" }, file: "/certificates/bilgi-guvenligi-cisco.pdf" },
  { date: "05/2024", title: { tr: "Algoritma Programlama ve Veri Yapılarına Giriş", en: "Introduction to Algorithms and Data Structures" }, issuer: { tr: "BTK Akademi", en: "BTK Academy" }, file: "/certificates/algoritma-veri-btk.pdf" },
  { date: "11/2023", title: { tr: "NDG Linux Essentials", en: "NDG Linux Essentials" }, issuer: { tr: "Cisco Networking Academy", en: "Cisco Networking Academy" }, file: "/certificates/linux-essentials-cisco.pdf" },
  { date: "11/2023", title: { tr: "NDG Linux Unhatched", en: "NDG Linux Unhatched" }, issuer: { tr: "Cisco Networking Academy", en: "Cisco Networking Academy" }, file: "/certificates/linux-unhatched-cisco.pdf" },
];

export function pick(text: LocalizedText, locale: Locale) {
  return text[locale];
}
