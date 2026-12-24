import { StartButton } from "./start-button";

const steps = [
  "Jawab 8 pertanyaan tentang kebiasaan belajarmu.",
  "Isi nama dan email.",
  "Lihat hasil dan tipsnya.",
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-14" id="cara-kerja">
      <h2 className="text-2xl font-extrabold sm:text-3xl">Cara kerjanya</h2>
      <ol className="mt-6 space-y-4">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-4 text-lg">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo-700 font-bold text-white">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <StartButton />
      </div>
    </section>
  );
}
