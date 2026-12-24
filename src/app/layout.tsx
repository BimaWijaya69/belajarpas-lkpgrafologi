import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BelajarPas - Bima Wijaya",
  description: "Jawab 8 pertanyaan dan kenali kecenderungan gaya belajarmu.",
  icons: {
    icon: "/favicons.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={cn("font-sans", geist.variable)}
    >
      <body className={font.className}>{children}</body>
    </html>
  );
}
