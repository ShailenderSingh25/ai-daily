"use client";

import type { Lesson } from "@/types";
import { Button } from "@/components/ui/Button";

interface LessonContentProps {
  lesson: Lesson;
  onBack: () => void;
  onTakeQuiz: () => void;
}

export function LessonContent({
  lesson,
  onBack,
  onTakeQuiz,
}: LessonContentProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" onClick={onBack}>
          ← Back to list
        </Button>
      </div>
      <header>
        <h2 className="text-xl font-semibold text-stone-900">{lesson.title}</h2>
        <p className="mt-1 text-sm text-stone-500">
          {lesson.durationMinutes} min read
        </p>
      </header>
      <div
        className="prose prose-stone max-w-none text-stone-700 prose-p:leading-relaxed prose-p:first:mt-0"
        dangerouslySetInnerHTML={{ __html: lesson.content.trim() }}
      />
      {lesson.keyTakeaways && lesson.keyTakeaways.length > 0 && (
        <div className="rounded-lg border border-stone-200 bg-stone-50 p-4">
          <h3 className="text-sm font-semibold text-stone-800">Key takeaways</h3>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-stone-700">
            {lesson.keyTakeaways.map((takeaway, i) => (
              <li key={i}>{takeaway}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="flex flex-wrap gap-2 border-t border-stone-200 pt-4">
        <Button variant="secondary" onClick={onBack}>
          Back to list
        </Button>
        <Button variant="primary" onClick={onTakeQuiz}>
          Take quiz
        </Button>
      </div>
    </div>
  );
}
