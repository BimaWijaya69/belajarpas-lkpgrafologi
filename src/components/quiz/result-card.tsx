import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Style } from "@/data/questions";
import { results } from "@/data/results";
import { calculate, styles } from "@/lib/scoring";

type Props = { name: string; answers: Style[]; onRestart: () => void };

export function ResultCard({ name, answers, onRestart }: Props) {
  const { counts, percent, winner } = calculate(answers);
  const result = results[winner];

  return (
    <div className="animate-in fade-in duration-500 motion-reduce:animate-none">
      <p className="text-slate-600">Hai, {name}! Kecenderungan belajarmu:</p>
      <h2 className="mt-1 text-4xl font-extrabold text-violet-700">
        {result.name}
      </h2>
      <p className="mt-3">{result.description}</p>

      <div className="mt-6 space-y-4">
        {styles.map((s) => (
          <div key={s}>
            <p className="mb-1 flex justify-between text-sm font-bold">
              <span>{results[s].name}</span>
              <span>
                {counts[s]} dari {answers.length} ({percent[s]}%)
              </span>
            </p>
            <Progress value={percent[s]} aria-label={results[s].name} />
          </div>
        ))}
      </div>

      <h3 className="mt-8 text-lg font-bold">Tips yang bisa kamu coba</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {result.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button
          onClick={onRestart}
          className="bg-violet-600 text-white hover:bg-violet-700"
        >
          Ulangi Kuis
        </Button>
        <Link href="/" className="font-bold text-violet-700 underline">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
