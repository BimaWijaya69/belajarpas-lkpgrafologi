import { Benefits } from "@/components/landing/benefits";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Problem } from "@/components/landing/problem";
import { TrackPageView } from "@/components/track-page-view";
import { Textloop } from "@/components/landing/txtloop";
import { Footer } from "@/components/landing/footer";
import Navbar from "@/components/landing/navbar";

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-white text-slate-900">
      <Navbar />
      <TrackPageView />
      <div className="relative z-20">
        <Hero />
      </div>
      <div className="pointer-events-none relative z-0 overflow-hidden select-none">
        <Textloop />
      </div>
      <div className="relative z-10">
        <Problem />
        <Benefits />
        <HowItWorks />
      </div>
      <Footer />
    </main>
  );
}
