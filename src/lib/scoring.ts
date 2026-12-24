import type { Style } from "@/data/questions";

export const styles: Style[] = ["visual", "auditori", "kinestetik"];

export function calculate(answers: Style[]) {
  const counts: Record<Style, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };
  answers.forEach((a) => counts[a]++);

  // Kalau seri, menang yang dipilih di nomor paling akhir.
  const max = Math.max(...Object.values(counts));
  const winner = [...answers].reverse().find((a) => counts[a] === max)!;

  // Bulatkan persentase dengan total tetap 100.
  const exact = (s: Style) => (counts[s] * 100) / answers.length;
  const percent = {} as Record<Style, number>;
  styles.forEach((s) => (percent[s] = Math.floor(exact(s))));
  let rest = 100 - styles.reduce((sum, s) => sum + percent[s], 0);
  [...styles]
    .sort(
      (a, b) =>
        (exact(b) % 1) - (exact(a) % 1) ||
        Number(b === winner) - Number(a === winner),
    )
    .forEach((s) => {
      if (rest > 0) {
        percent[s]++;
        rest--;
      }
    });

  return { counts, percent, winner };
}
