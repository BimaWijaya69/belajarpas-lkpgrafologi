import type { Style } from "./questions";

export const results: Record<
  Style,
  { name: string; description: string; tips: string[] }
> = {
  visual: {
    name: "Visual",
    description:
      "Kamu cenderung suka memahami materi lewat gambar, warna, dan susunan.",
    tips: [
      "Buat mind map.",
      "Tandai catatan dengan warna.",
      "Ubah catatan jadi diagram.",
    ],
  },
  auditori: {
    name: "Auditori",
    description:
      "Kamu cenderung suka memahami materi lewat suara dan percakapan.",
    tips: [
      "Jelaskan ulang dengan suara.",
      "Diskusikan dengan teman.",
      "Dengarkan rekaman materi.",
    ],
  },
  kinestetik: {
    name: "Kinestetik",
    description: "Kamu cenderung suka memahami materi lewat praktik dan gerak.",
    tips: [
      "Perbanyak latihan soal.",
      "Coba praktik langsung.",
      "Beri jeda untuk bergerak.",
    ],
  },
};
