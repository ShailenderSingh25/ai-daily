import { lessons } from "@/lib/data/lessons";
import type { UserProgress } from "@/types";

interface LessonProgressListProps {
  progress: UserProgress;
}

export function LessonProgressList({ progress }: LessonProgressListProps) {
  const completedSet = new Set(progress.completedLessonIds);
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-stone-700">Lessons</h3>
      <ul className="space-y-1 text-sm text-stone-600">
        {lessons.map((lesson) => {
          const done = completedSet.has(lesson.id);
          const score = progress.quizScores[lesson.id];
          return (
            <li key={lesson.id} className="flex items-center gap-2">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  done ? "bg-stone-700" : "bg-stone-300"
                }`}
              />
              <span className={done ? "text-stone-800" : "text-stone-500"}>
                {lesson.title}
              </span>
              {score !== undefined && (
                <span className="text-stone-400">
                  Quiz: {score}/5
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
