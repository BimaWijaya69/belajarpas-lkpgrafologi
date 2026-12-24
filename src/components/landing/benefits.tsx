const benefits = [
  [
    "Kenal preferensimu",
    "Lihat apakah kamu cenderung visual, auditori, atau kinestetik.",
  ],
  [
    "Dapat tips praktis",
    "Saran singkat yang bisa dicoba di sesi belajar berikutnya.",
  ],
  ["Cepat dan ringan", "Hanya 8 pertanyaan dan nyaman diisi dari HP."],
];

export function Benefits() {
  return (
    <section className="bg-indigo-50 px-6 py-14" id="manfaat">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Yang kamu dapat</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {benefits.map(([title, text]) => (
            <div key={title} className="border-t-4 border-indigo-700 pt-3">
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-1">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
