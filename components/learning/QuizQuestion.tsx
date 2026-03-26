"use client";

import type { QuizQuestion as QuizQuestionType } from "@/types";

interface QuizQuestionProps {
  question: QuizQuestionType;
  questionNumber: number;
  totalQuestions: number;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedIndex,
  onSelect,
}: QuizQuestionProps) {
  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-stone-500">
        Question {questionNumber} of {totalQuestions}
      </p>
      <p className="text-lg font-medium text-stone-900">
        {question.questionText}
      </p>
      <ul className="space-y-2">
        {question.options.map((option, index) => (
          <li key={index}>
            <button
              type="button"
              onClick={() => onSelect(index)}
              className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition ${
                selectedIndex === index
                  ? "border-stone-700 bg-stone-100 font-medium text-stone-900"
                  : "border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
              }`}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
