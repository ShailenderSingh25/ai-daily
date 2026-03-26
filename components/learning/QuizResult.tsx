"use client";

import Link from "next/link";

interface QuizResultProps {
  score: number;
  total: number;
  nextLessonHref?: string | null;
}

export function QuizResult({
  score,
  total,
  nextLessonHref,
}: QuizResultProps) {
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-stone-900">Quiz complete</h2>
      <p className="text-2xl font-medium text-stone-800">
        {score} / {total} ({percent}%)
      </p>
      <div className="flex flex-wrap gap-2">
        {nextLessonHref ? (
          <Link
            href={nextLessonHref}
            className="inline-flex items-center justify-center rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2"
          >
            Next Lesson
          </Link>
        ) : null}
        <Link
          href="/learning"
          className="inline-flex items-center justify-center rounded-lg bg-stone-200 px-4 py-2 text-sm font-medium text-stone-900 transition hover:bg-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2"
        >
          Back to lessons
        </Link>
      </div>
    </div>
  );
}
