import { Lightbulb, Sparkles, Zap } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";

const benefits = [
  {
    Icon: Sparkles,
    title: "Kenal preferensimu",
    text: "Lihat apakah kamu cenderung visual, auditori, atau kinestetik.",
  },
  {
    Icon: Lightbulb,
    title: "Dapat tips praktis",
    text: "Saran singkat yang bisa dicoba di sesi belajar berikutnya.",
  },
  {
    Icon: Zap,
    title: "Cepat dan ringan",
    text: "Hanya 8 pertanyaan dan nyaman diisi dari HP.",
  },
];

export function Benefits() {
  return (
    <section
      id="manfaat"
      className="scroll-mt-20 bg-linear-to-b from-white via-violet-100/70 to-white px-6 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-3xl font-extrabold text-indigo-950 sm:text-4xl">
          Yang kamu dapat
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {benefits.map(({ Icon, title, text }) => (
            <SpotlightCard
              key={title}
              theme="light"
              spotlightColor="#8b5cf6"
              intensity={0.8}
              borderGlow={1}
            >
              <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-violet-600 text-white">
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="text-lg font-bold text-indigo-950">{title}</h3>
              <p className="mt-2 text-slate-600">{text}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
