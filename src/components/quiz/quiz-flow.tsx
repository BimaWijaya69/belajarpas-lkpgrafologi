"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { questions, type Style } from "@/data/questions";
import { track, type TrackEvent } from "@/lib/tracking";
import { LeadForm } from "./lead-form";
import { QuestionCard } from "./question-card";
import { ResultCard } from "./result-card";

type Step = "intro" | "quiz" | "form" | "result";

export function QuizFlow() {
  const [step, setStep] = useState<Step>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Style[]>([]);
  const [name, setName] = useState("");
  const sent = useRef(new Set<TrackEvent>());

  function trackOnce(event: TrackEvent) {
    if (sent.current.has(event)) return;
    sent.current.add(event);
    track(event);
  }

  function select(style: Style) {
    trackOnce("QuizStart");
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = style;
      return next;
    });
  }

  function goNext() {
    if (index < questions.length - 1) return setIndex(index + 1);
    trackOnce("QuizCompleted");
    setStep("form");
  }

  function restart() {
    sent.current.clear();
    setAnswers([]);
    setName("");
    setIndex(0);
    setStep("intro");
  }

  if (step === "intro")
    return (
      <div className="text-center">
        <h1 className="text-3xl font-extrabold">Kuis Gaya Belajar</h1>
        <p className="mt-3 text-slate-600">
          Ada 8 pertanyaan. Pilih jawaban yang paling sesuai dengan kebiasaanmu,
          tidak ada benar atau salah.
        </p>
        <Button
          onClick={() => setStep("quiz")}
          className="mt-6 bg-violet-600 text-white hover:bg-violet-700"
        >
          Mulai
        </Button>
      </div>
    );

  if (step === "form")
    return (
      <LeadForm
        onBack={() => setStep("quiz")}
        onSubmit={(value) => {
          setName(value);
          trackOnce("Lead");
          setStep("result");
        }}
      />
    );

  if (step === "result")
    return <ResultCard name={name} answers={answers} onRestart={restart} />;

  return (
    <div>
      <p className="mb-2 text-sm font-bold text-violet-700">
        Pertanyaan {index + 1} dari {questions.length}
      </p>
      <Progress
        value={((index + 1) / questions.length) * 100}
        aria-label="Progres kuis"
        className="mb-8"
      />

      <QuestionCard
        key={index}
        index={index}
        selected={answers[index]}
        onSelect={select}
      />

      <div className="mt-8 flex justify-between">
        <Button
          variant="outline"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
        >
          Sebelumnya
        </Button>
        <Button
          disabled={!answers[index]}
          onClick={goNext}
          className="bg-violet-600 text-white hover:bg-violet-700"
        >
          Selanjutnya
        </Button>
      </div>
    </div>
  );
}
