import Link from "next/link";

export function StartButton() {
  return (
    <Link
      href="/kuis"
      className="relative z-30 inline-flex w-full shrink-0 justify-center rounded-full bg-yellow-300 px-8 py-4 text-lg font-bold text-indigo-950 hover:bg-yellow-200 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 sm:w-auto"
    >
      Mulai Kuis
    </Link>
  );
}
