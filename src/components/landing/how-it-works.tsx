import { ClipboardList, Mail, Trophy } from "lucide-react";
import { StartButton } from "./start-button";

const steps = [
  {
    Icon: ClipboardList,
    title: "Jawab kuis",
    text: "8 pertanyaan tentang kebiasaan belajarmu.",
  },
  { Icon: Mail, title: "Isi data", text: "Masukkan nama dan email." },
  {
    Icon: Trophy,
    title: "Lihat hasil",
    text: "Dapatkan gaya belajar dan tipsnya.",
  },
];

export function HowItWorks() {
  return (
    <section id="cara-kerja" className="scroll-mt-20 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-extrabold text-indigo-950 sm:text-4xl">
          Cara kerjanya
        </h2>
        <p className="mt-3 text-lg text-slate-600">Cuma tiga langkah.</p>

        <ol className="mt-12 grid text-left sm:grid-cols-3 sm:text-center">
          {steps.map(({ Icon, title, text }, i) => (
            <li
              key={title}
              className="relative flex gap-5 pb-10 last:pb-0 sm:flex-col sm:items-center sm:px-4 sm:pb-0"
            >
              {/* garis penghubung */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-7 top-14 h-[calc(100%-3.5rem)] w-0.5 bg-violet-200 sm:left-[calc(50%+2.5rem)] sm:top-7 sm:h-0.5 sm:w-[calc(100%-5rem)]"
                />
              )}
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-yellow-300 text-indigo-950 ring-8 ring-yellow-100">
                {" "}
                <Icon aria-hidden className="size-6" />
              </span>
              <div>
                <p className="text-sm font-bold text-violet-700">
                  Langkah {i + 1}
                </p>
                <h3 className="mt-1 text-lg font-bold text-indigo-950">
                  {title}
                </h3>
                <p className="mt-1 text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <StartButton />
        </div>
      </div>
    </section>
  );
}
