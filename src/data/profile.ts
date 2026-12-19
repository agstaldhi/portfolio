export type L10n = {
  id: string;
  en: string;
};

export interface Profile {
  name: string;
  shortName: string;
  monogram: string;
  role: L10n;
  email: string;
  whatsappUrl: string;
  whatsappDisplay: string;
  github: string;
  x: string;
  xHandle: string;
  linkedin: string;
  /** TODO(Aldhi): add public/cv-aldhi.pdf and change this to "/cv-aldhi.pdf" */
  cvUrl: string | null;
  heroLine: L10n;
  bio: L10n[];
  focusAreas: {
    id: string;
    title: L10n;
    detail: L10n;
  }[];
  responsePromise: L10n;
}

export const profile: Profile = {
  name: "Agusta Aldhi",
  shortName: "Aldhi",
  monogram: "A",
  role: {
    id: "Digital Creative Developer",
    en: "Digital Creative Developer",
  },
  email: "aldhiagst@gmail.com",
  whatsappUrl: "https://wa.me/6285655761600",
  whatsappDisplay: "085655761600",
  github: "https://github.com/agstaldhi",
  x: "https://x.com/agst_aldhi",
  xHandle: "@agst_aldhi",
  linkedin: "https://linkedin.com/in/agstaldhi/",
  cvUrl: null,
  heroLine: {
    id: "Membangun aplikasi web interaktif, arsitektur backend yang rapi, dan perangkat lunak Python yang cepat digunakan.",
    en: "Building interactive web applications, clean backend architecture, and practical Python tools.",
  },
  bio: [
    {
      id: "Saya pengembang web yang mengerjakan sisi frontend maupun backend untuk membangun situs dan aplikasi yang fungsional, terstruktur, dan cepat diakses.",
      en: "I am a web developer working across frontend and backend to build functional, well-structured, and responsive websites.",
    },
    {
      id: "Di luar pengembangan web, saya membangun aplikasi desktop dan skrip otomasi dengan Python untuk membantu menyelesaikan persoalan data dan alur kerja harian.",
      en: "Beyond web development, I build Python desktop applications and scripting tools to automate workflows and solve data problems.",
    },
    {
      id: "Saya terbuka untuk kolaborasi proyek baru, pengembangan antarmuka interaktif, maupun kebutuhan teknis web lainnya.",
      en: "I am open to new project collaborations, interactive interfaces, and full-stack web work.",
    },
  ],
  focusAreas: [
    {
      id: "web",
      title: { id: "Pengembangan web", en: "Web development" },
      detail: {
        id: "Membangun antarmuka React dan TypeScript beserta lapisan backend yang terhubung ke basis data.",
        en: "Building React and TypeScript interfaces alongside database-backed backend services.",
      },
    },
    {
      id: "python",
      title: { id: "Aplikasi Python & data", en: "Python apps & data" },
      detail: {
        id: "Membuat aplikasi desktop, skrip otomasi, serta antarmuka prediksi berbasis Streamlit dan Python.",
        en: "Creating desktop apps, automation scripts, and prediction tools with Python and Streamlit.",
      },
    },
    {
      id: "uiux",
      title: { id: "Desain antarmuka & gerak", en: "Interface & motion craft" },
      detail: {
        id: "Merancang tata letak yang terbaca jelas, responsif di ponsel, dan tetap ringan saat diberi grafis interaktif.",
        en: "Designing readable layouts that hold up on mobile and stay lightweight with interactive graphics.",
      },
    },
  ],
  responsePromise: {
    id: "Biasanya saya membalas dalam 24 jam pada hari kerja.",
    en: "I typically reply within 24 hours on working days.",
  },
};
