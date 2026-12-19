import type { L10n } from "./profile";

export interface Milestone {
  id: string;
  date: string;
  kind: "work" | "education" | "freelance" | "cert";
  title: L10n;
  org?: string;
  detail: L10n;
  isPlaceholder?: boolean;
}

/**
 * TODO(Aldhi): Ganti entri placeholder berikut dengan riwayat asli
 * (pekerjaan, pendidikan, proyek lepas, atau sertifikasi).
 */
export const milestones: Milestone[] = [
  {
    id: "todo-work",
    date: "[TODO: Tahun]",
    kind: "work",
    title: {
      id: "[TODO(Aldhi)] Pengalaman kerja atau proyek lepas",
      en: "[TODO(Aldhi)] Work experience or freelance role",
    },
    org: "[TODO(Aldhi)] Nama instansi / klien",
    detail: {
      id: "Placeholder jujur: tambahkan peran, tanggung jawab utama, dan hasil nyata Anda di src/data/timeline.ts.",
      en: "Honest placeholder: add your real role, key responsibilities, and outcomes in src/data/timeline.ts.",
    },
    isPlaceholder: true,
  },
  {
    id: "todo-education",
    date: "[TODO: Tahun]",
    kind: "education",
    title: {
      id: "[TODO(Aldhi)] Pendidikan formal atau bootcamp",
      en: "[TODO(Aldhi)] Formal education or training",
    },
    org: "[TODO(Aldhi)] Universitas / lembaga",
    detail: {
      id: "Placeholder jujur: cantumkan jurusan, tahun, dan fokus studi yang relevan dengan rekayasa web atau data.",
      en: "Honest placeholder: list your degree, years, and study focus relevant to web or software engineering.",
    },
    isPlaceholder: true,
  },
  {
    id: "todo-cert",
    date: "[TODO: Tahun]",
    kind: "cert",
    title: {
      id: "[TODO(Aldhi)] Sertifikasi atau pencapaian terverifikasi",
      en: "[TODO(Aldhi)] Verified certification or milestone",
    },
    org: "[TODO(Aldhi)] Penyelenggara",
    detail: {
      id: "Placeholder jujur: isi hanya dengan sertifikasi atau pencapaian yang dapat diverifikasi.",
      en: "Honest placeholder: populate only with real, verifiable certifications or milestones.",
    },
    isPlaceholder: true,
  },
];
