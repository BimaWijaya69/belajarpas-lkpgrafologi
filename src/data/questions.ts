export type Style = "visual" | "auditori" | "kinestetik";

type Question = { text: string; options: { style: Style; label: string }[] };

const q = (text: string, ...options: [Style, string][]): Question => ({
  text,
  options: options.map(([style, label]) => ({ style, label })),
});

export const questions: Question[] = [
  q(
    "Saat ada materi baru, kamu paling cepat paham kalau…",
    ["visual", "Melihat diagram atau gambar"],
    ["auditori", "Mendengar penjelasan guru atau dosen"],
    ["kinestetik", "Langsung mencoba sendiri"],
  ),
  q(
    "Waktu persiapan ujian, kamu biasanya…",
    ["auditori", "Mengucapkan ulang materi"],
    ["kinestetik", "Mengerjakan latihan soal berulang-ulang"],
    ["visual", "Membuat mind map atau menandai catatan dengan warna"],
  ),
  q(
    "Saat mencatat di kelas, kamu cenderung…",
    ["auditori", "Sedikit mencatat, lebih banyak menyimak"],
    ["kinestetik", "Menulis sambil membuat contoh sendiri"],
    ["visual", "Membuat bagan, panah, atau simbol"],
  ),
  q(
    "Mau belajar pakai aplikasi baru, kamu akan…",
    ["kinestetik", "Langsung klik dan coba-coba"],
    ["visual", "Melihat tangkapan layar panduannya"],
    ["auditori", "Minta teman menjelaskan"],
  ),
  q(
    "Yang paling kamu ingat dari sebuah pelajaran adalah…",
    ["visual", "Tampilan slide atau tulisan di papan"],
    ["kinestetik", "Kegiatan atau praktik yang dilakukan"],
    ["auditori", "Ucapan dan cerita pengajar"],
  ),
  q(
    "Saat menghafal, cara favoritmu…",
    ["auditori", "Merekam suara lalu mendengarkannya"],
    ["kinestetik", "Menghafal sambil berjalan atau bergerak"],
    ["visual", "Membayangkan letak tulisannya di halaman"],
  ),
  q(
    "Dalam kerja kelompok, kamu paling suka…",
    ["visual", "Membuat desain presentasinya"],
    ["auditori", "Berdiskusi dan menyampaikan ide"],
    ["kinestetik", "Membuat alat peraga atau demo"],
  ),
  q(
    "Hal yang paling mengganggu konsentrasimu…",
    ["auditori", "Suara berisik atau obrolan"],
    ["kinestetik", "Duduk diam terlalu lama"],
    ["visual", "Meja atau ruangan berantakan"],
  ),
];
