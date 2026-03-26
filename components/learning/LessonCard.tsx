import type { Lesson } from "@/types";
import { Card } from "@/components/ui/Card";

interface LessonCardProps {
  lesson: Lesson;
  completed: boolean;
}

export function LessonCard({ lesson, completed }: LessonCardProps) {
  return (
    <Card className="cursor-pointer transition hover:border-stone-300 hover:shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-medium text-stone-900">{lesson.title}</h3>
          <p className="mt-1 text-sm text-stone-500 line-clamp-2">
            {lesson.description}
          </p>
          <p className="mt-2 text-xs text-stone-400">
            {lesson.durationMinutes} min
          </p>
        </div>
        {completed && (
          <span className="shrink-0 rounded bg-stone-200 px-2 py-0.5 text-xs font-medium text-stone-600">
            Done
          </span>
        )}
      </div>
    </Card>
  );
}
