import type { L10n } from "./profile";

export type SkillGroup = "frontend" | "creative" | "backend";

export interface Skill {
  id: string;
  name: string;
  group: SkillGroup;
  note: L10n;
  projectSlugs: string[];
}

export const skillGroupLabels: Record<SkillGroup, L10n> = {
  frontend: { id: "Frontend", en: "Frontend" },
  creative: { id: "Kreatif & 3D", en: "Creative & 3D" },
  backend: { id: "Backend & Data", en: "Backend & Data" },
};

export const skills: Skill[] = [
  {
    id: "react",
    name: "React",
    group: "frontend",
    note: {
      id: "Dipakai membangun antarmuka Web Notes App dan fondasi portofolio ini dengan arsitektur komponen yang terpisah rapi.",
      en: "Used to build the Web Notes App interface and this portfolio with modular component architecture.",
    },
    projectSlugs: ["web-notes-app"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    group: "frontend",
    note: {
      id: "Menjaga skema data, validasi form, dan kontrak state di Web Notes App serta sistem WebGL di situs ini.",
      en: "Enforces data schemas, form validation, and WebGL state contracts in Web Notes App and this site.",
    },
    projectSlugs: ["web-notes-app"],
  },
  {
    id: "html-css-js",
    name: "HTML, CSS & JS",
    group: "frontend",
    note: {
      id: "Dasar semantik, tata letak responsif, dan interaksi murni yang dipakai pada proyek Portfolio Website versi awal.",
      en: "Semantic markup, responsive styling, and vanilla interactions used in the earlier Portfolio Website.",
    },
    projectSlugs: ["portfolio-website"],
  },
  {
    id: "ui-ux",
    name: "UI/UX & Tailwind",
    group: "frontend",
    note: {
      id: "Merancang sistem warna, tipografi fluida, dan antarmuka aksesibel yang mudah dipindai di ponsel maupun desktop.",
      en: "Designing token-driven color systems, fluid type scales, and accessible responsive interfaces.",
    },
    projectSlugs: ["web-notes-app", "portfolio-website"],
  },
  {
    id: "threejs",
    name: "Three.js & GLSL",
    group: "creative",
    note: {
      id: "Membangun objek 3D prosedural berbasis GLSL shader, pencahayaan Fresnel studio, dan koreografi kamera di situs ini.",
      en: "Building procedural 3D geometry, custom GLSL Fresnel studio shaders, and scroll-driven camera choreography on this site.",
    },
    projectSlugs: ["portfolio-website"],
  },
  {
    id: "motion",
    name: "Framer Motion",
    group: "creative",
    note: {
      id: "Mengatur transisi antarmuka berbasis fisika pegas dan peralihan halaman yang menghormati preferensi gerak pengguna.",
      en: "Orchestrating spring-driven UI transitions and route changes that respect reduced-motion preferences.",
    },
    projectSlugs: ["portfolio-website"],
  },
  {
    id: "python",
    name: "Python",
    group: "backend",
    note: {
      id: "Digunakan untuk membangun aplikasi desktop, skrip otomasi, dan model prediksi kelahiran ternak.",
      en: "Used for desktop applications, automation scripts, and the livestock birth rate prediction model.",
    },
    projectSlugs: ["livestock-birth-rate-prediction"],
  },
  {
    id: "streamlit-ml",
    name: "Streamlit & ML",
    group: "backend",
    note: {
      id: "Menyajikan model prediksi tingkat kelahiran ternak ke antarmuka web interaktif yang bisa dicoba langsung.",
      en: "Deploying the livestock birth rate machine learning model into a live, browser-accessible web app.",
    },
    projectSlugs: ["livestock-birth-rate-prediction"],
  },
  {
    id: "php-express",
    name: "PHP & Express",
    group: "backend",
    note: {
      id: "Menangani logika server dan alur layanan pada proyek Hospital Management System (SIMRS).",
      en: "Handling server logic and backend service routes in the Hospital Management System (SIMRS).",
    },
    projectSlugs: ["hospital-management-system"],
  },
  {
    id: "databases",
    name: "PostgreSQL & Firestore",
    group: "backend",
    note: {
      id: "Penyimpanan relasional PostgreSQL untuk SIMRS dan basis data dokumen Firestore untuk Web Notes App.",
      en: "Relational storage with PostgreSQL in SIMRS and real-time document storage with Firestore in Web Notes App.",
    },
    projectSlugs: ["hospital-management-system", "web-notes-app"],
  },
];
