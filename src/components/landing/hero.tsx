import { Ear, Eye, Hand } from "lucide-react";
import { StartButton } from "./start-button";
import ShinyText from "@/components/ShinyText";

const styles = [
  {
    name: "Visual",
    hint: "lewat gambar",
    Icon: Eye,
    color: "bg-blue-100 text-blue-900",
  },
  {
    name: "Auditori",
    hint: "lewat suara",
    Icon: Ear,
    color: "bg-orange-100 text-orange-900",
  },
  {
    name: "Kinestetik",
    hint: "lewat praktik",
    Icon: Hand,
    color: "bg-green-100 text-green-900",
  },
];

export function Hero() {
  return (
    <section className="bg-linear-to-b from-violet-100 to-white px-6 pb-16 pt-28 text-center text-indigo-950 sm:pb-24 sm:pt-32">
      {/* cahaya lembut di sudut */}
      <div
        aria-hidden
        className="absolute -left-24 top-20 size-72 rounded-full bg-fuchsia-300/40 blur-3xl"
      />
      {/* <div
        aria-hidden
        className="absolute -right-24 bottom-10 size-80 rounded-full bg-indigo-300/40 blur-3xl"
      /> */}

      <div className="relative mx-auto max-w-4xl">
        {/* <p className="font-bold text-[#d1beef]"> */}
        <ShinyText
          text="✦ BelajarPas, Kuis Gaya Belajar ✦"
          color="#914dff"
          shineColor="#d1beef"
          speed={2}
          shineWidth={40}
          softness={0.8}
          trigger="loop"
          delay={0}
          angle={120}
          bands={1}
          glow={0}
          direction="left"
          easing="smooth"
          yoyo={false}
          followPointer={false}
          pauseOnHover={false}
          disabled={false}
        />
        {/* </p> */}
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
          Belajar udah lama, tapi susah nempel?
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-slate-700">
          Jawab 8 pertanyaan, kenali kecenderungan gaya belajarmu, dan dapatkan
          tips yang bisa langsung dicoba.
        </p>
        <div className="mt-8">
          <StartButton />
        </div>
        {/* <ul className="mt-12 grid gap-3 text-left sm:grid-cols-3">
          {styles.map(({ name, hint, Icon, color }) => (
            <li
              key={name}
              className={`flex items-center gap-3 rounded-2xl p-4 shadow-sm ${color}`}
            >
              <Icon aria-hidden className="size-7" />
              <span>
                <strong className="block">{name}</strong>
                {hint}
              </span>
            </li>
          ))}
        </ul> */}
      </div>
    </section>
  );
}
