"use client";

import Link from "next/link";
import { lessons } from "@/lib/data/lessons";
import { LessonCard } from "./LessonCard";
import { useProgress } from "@/lib/hooks/useProgress";

export function LessonList() {
  const { progress } = useProgress();
  const completedSet = new Set(progress.completedLessonIds);

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-medium text-stone-800">
        AI Foundations for Professionals
      </h2>
      <ul className="space-y-2">
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <Link href={`/learning/${lesson.slug}`} className="block">
              <LessonCard
                lesson={lesson}
                completed={completedSet.has(lesson.id)}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
