import { QuizFlow } from "@/components/quiz/quiz-flow";
import { TrackPageView } from "@/components/track-page-view";

export default function KuisPage() {
  return (
    <main className="min-h-dvh bg-violet-50 px-4 py-10 text-indigo-950">
      <TrackPageView />
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-6 shadow-sm sm:p-10">
        <QuizFlow />
      </div>
    </main>
  );
}
