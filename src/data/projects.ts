import comicImg from "@/assets/comicweb.png";
import predictImg from "@/assets/predictweb.png";
import hospitalImg from "@/assets/hospitalweb.png";
import portoImg from "@/assets/portoweb.png";
import type { L10n } from "./profile";

export type DyeColor = "secang" | "kunyit" | "nila-700" | "lumut";

export interface ProjectImage {
  src: string;
  alt: L10n;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  /** TODO(Aldhi): isi tahun rilis asli masing-masing proyek */
  year?: number;
  kind: "Web" | "ML" | "System" | "Portfolio";
  kindLabel: L10n;
  summary: L10n;
  role: L10n;
  stack: string[];
  problem?: L10n;
  work?: L10n;
  outcome?: L10n;
  links: {
    live?: string;
    repo?: string;
  };
  images: ProjectImage[];
  motif: {
    kind: 0 | 1 | 2;
    seed: number;
    palette: [DyeColor, DyeColor];
  };
}

export const projects: Project[] = [
  {
    slug: "web-notes-app",
    title: "Web Notes App",
    kind: "Web",
    kindLabel: { id: "Aplikasi web", en: "Web app" },
    summary: {
      id: "Aplikasi catatan web untuk mengelola daftar bacaan komik pribadi dengan sinkronisasi Firestore.",
      en: "A personal web notes application for organizing and tracking a comic reading list synced with Firestore.",
    },
    role: {
      id: "Pengembang mandiri (frontend & basis data)",
      en: "Solo developer (frontend & database)",
    },
    stack: ["React", "TypeScript", "Firestore"],
    problem: {
      id: "Daftar bacaan komik pribadi sulit dipantau lintas perangkat tanpa pencatatan terpusat yang cepat diperbarui.",
      en: "Tracking a personal comic reading list across devices is cumbersome without a fast, synced record.",
    },
    work: {
      id: "Membangun antarmuka pengelolaan daftar komik dengan React dan TypeScript yang terhubung langsung ke Cloud Firestore.",
      en: "Built a React and TypeScript interface for managing comic entries backed by Cloud Firestore.",
    },
    links: {
      repo: "https://github.com/agstaldhi/komik-manager-web",
    },
    images: [
      {
        src: comicImg,
        alt: {
          id: "Tangkapan layar antarmuka Web Notes App untuk daftar komik pribadi",
          en: "Screenshot of the Web Notes App interface for managing personal comics",
        },
        width: 1361,
        height: 601,
      },
    ],
    motif: {
      kind: 0,
      seed: 104,
      palette: ["kunyit", "secang"],
    },
  },
  {
    slug: "livestock-birth-rate-prediction",
    title: "Livestock Birth Rate Prediction",
    kind: "ML",
    kindLabel: { id: "Python & ML", en: "Python & ML" },
    summary: {
      id: "Aplikasi pembelajaran mesin berbasis Python dan Streamlit untuk memprediksi tingkat kelahiran ternak.",
      en: "A Python and Streamlit machine learning web application for predicting livestock birth rates.",
    },
    role: {
      id: "Pengembang Python & antarmuka Streamlit",
      en: "Python & Streamlit developer",
    },
    stack: ["Python", "Streamlit", "Machine Learning"],
    problem: {
      id: "Perlu alat bantu yang mudah diakses lewat peramban agar pengguna dapat menjalankan prediksi kelahiran ternak tanpa menyentuh kode.",
      en: "Needed a browser-accessible interface so users can run livestock birth-rate predictions without touching code.",
    },
    work: {
      id: "Mengemas model machine learning Python ke dalam aplikasi web Streamlit yang dapat digunakan langsung secara daring.",
      en: "Packaged a Python machine learning model into a live Streamlit web application.",
    },
    links: {
      live: "https://prediksiapp.streamlit.app/",
    },
    images: [
      {
        src: predictImg,
        alt: {
          id: "Tangkapan layar aplikasi prediksi tingkat kelahiran ternak di Streamlit",
          en: "Screenshot of the Livestock Birth Rate Prediction Streamlit app",
        },
        width: 1917,
        height: 920,
      },
    ],
    motif: {
      kind: 1,
      seed: 239,
      palette: ["lumut", "kunyit"],
    },
  },
  {
    slug: "hospital-management-system",
    title: "Hospital Management System",
    kind: "System",
    kindLabel: { id: "Sistem informasi", en: "Web system" },
    summary: {
      id: "Sistem informasi manajemen rumah sakit (SIMRS) untuk membantu pengelolaan operasional rumah sakit.",
      en: "A hospital management system (SIMRS) built to manage operational needs across hospital workflows.",
    },
    role: {
      id: "Pengembang full-stack",
      en: "Full-stack developer",
    },
    stack: ["PHP", "Express", "PostgreSQL"],
    problem: {
      id: "Kebutuhan pengelolaan data pasien dan operasional rumah sakit menuntut struktur basis data relasional yang rapi.",
      en: "Managing hospital operations requires a structured relational database and reliable backend workflows.",
    },
    work: {
      id: "Mengembangkan modul aplikasi dengan PHP, layanan Express, dan penyimpanan relasional PostgreSQL.",
      en: "Developed application modules using PHP, Express services, and a PostgreSQL relational database.",
    },
    links: {
      repo: "https://github.com/agstaldhi/simrs",
    },
    images: [
      {
        src: hospitalImg,
        alt: {
          id: "Tangkapan layar antarmuka Sistem Informasi Manajemen Rumah Sakit",
          en: "Screenshot of the Hospital Management System interface",
        },
        width: 2816,
        height: 1536,
      },
    ],
    motif: {
      kind: 2,
      seed: 377,
      palette: ["secang", "nila-700"],
    },
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website (v1)",
    kind: "Portfolio",
    kindLabel: { id: "Web statis", en: "Static web" },
    summary: {
      id: "Proyek website portofolio pribadi versi sebelumnya yang dibangun dengan HTML, CSS, dan JavaScript murni.",
      en: "An earlier personal portfolio website built with vanilla HTML, CSS, and JavaScript.",
    },
    role: {
      id: "Desain & pengembangan frontend",
      en: "Design & frontend development",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    problem: {
      id: "Membangun halaman profil pribadi yang ringan tanpa bergantung pada kerangka kerja berat.",
      en: "Building a lightweight personal showcase without relying on heavy frontend frameworks.",
    },
    work: {
      id: "Menyusun tata letak responsif dan interaksi dasar langsung memakai HTML, CSS, dan JavaScript.",
      en: "Authored responsive layouts and core interactions directly in vanilla HTML, CSS, and JavaScript.",
    },
    links: {
      repo: "https://github.com/agstaldhi/my-portfolio",
    },
    images: [
      {
        src: portoImg,
        alt: {
          id: "Tangkapan layar proyek website portofolio pribadi versi awal",
          en: "Screenshot of the earlier personal portfolio website",
        },
        width: 1362,
        height: 595,
      },
    ],
    motif: {
      kind: 0,
      seed: 512,
      palette: ["nila-700", "kunyit"],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
