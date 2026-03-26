"use client";

import { useState } from "react";
import type { Quiz as QuizType } from "@/types";
import { QuizQuestion } from "./QuizQuestion";
import { Button } from "@/components/ui/Button";

interface QuizProps {
  quiz: QuizType;
  lessonTitle: string;
  onBack: () => void;
  onComplete: (score: number) => void;
}

export function Quiz({ quiz, lessonTitle, onBack, onComplete }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    quiz.questions.map(() => null)
  );

  const question = quiz.questions[currentIndex];
  const isLast = currentIndex === quiz.questions.length - 1;
  const allAnswered = answers.every((a) => a !== null);

  const handleSelect = (index: number) => {
    const next = [...answers];
    next[currentIndex] = index;
    setAnswers(next);
  };

  const handleNext = (overrideLastAnswer?: number) => {
    if (isLast) {
      const lastAnswer = overrideLastAnswer ?? answers[currentIndex];
      const finalAnswers = [...answers];
      finalAnswers[currentIndex] = lastAnswer;
      const score = finalAnswers.reduce((acc: number, a, i) => {
        return acc + (a === quiz.questions[i].correctIndex ? 1 : 0);
      }, 0);
      onComplete(score);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" onClick={onBack}>
          ← Back
        </Button>
      </div>
      <header>
        <h2 className="text-xl font-semibold text-stone-900">
          Quiz: {lessonTitle}
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          {quiz.questions.length} questions
        </p>
      </header>
      <QuizQuestion
        question={question}
        questionNumber={currentIndex + 1}
        totalQuestions={quiz.questions.length}
        selectedIndex={answers[currentIndex]}
        onSelect={handleSelect}
      />
      <div className="flex justify-end">
        <Button
          variant="primary"
          onClick={() => handleNext(answers[currentIndex] ?? undefined)}
          disabled={answers[currentIndex] === null}
        >
          {isLast ? "Submit" : "Next"}
        </Button>
      </div>
    </div>
  );
}
