import { BookX, Compass, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const problems = [
  {
    Icon: BookX,
    title: "Dibaca, lalu lupa",
    text: "Catatan sudah dibaca berkali-kali, tapi hilang saat ujian.",
  },
  {
    Icon: Users,
    title: "Ikut cara teman",
    text: "Cara belajar teman kelihatan ampuh, tapi di kamu biasa saja.",
  },
  {
    Icon: Compass,
    title: "Bingung mulai",
    text: "Mau belajar, tapi tidak tahu harus pakai cara apa.",
  },
];

export function Problem() {
  return (
    <section id="masalah" className="scroll-mt-20 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-indigo-950 sm:text-4xl">
            Pernah ngalamin ini?
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Tenang, banyak pelajar juga merasakannya.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {problems.map(({ Icon, title, text }) => (
            <Card
              key={title}
              className="rounded-3xl bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-200/60 motion-reduce:transform-none"
            >
              <CardHeader>
                <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-violet-100 text-violet-700">
                  <Icon aria-hidden className="size-6" />
                </span>
                <CardTitle className="text-lg font-bold text-indigo-950">
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-base text-slate-600">
                {text}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
