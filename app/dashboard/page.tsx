"use client";

import Link from "next/link";
import { useProgress } from "@/lib/hooks/useProgress";
import { getNextIncompleteLessonSlug } from "@/lib/data/lessons";
import { ProgressOverview } from "@/components/dashboard/ProgressOverview";
import { StreakDisplay } from "@/components/dashboard/StreakDisplay";
import { StatsCard } from "@/components/dashboard/StatsCard";

export default function DashboardPage() {
  const {
    progress,
    courseProgressPercent,
    averageQuizScore,
  } = useProgress();
  const resumeHref = getNextIncompleteLessonSlug(progress.completedLessonIds);
  const resumeLink = resumeHref ? `/learning/${resumeHref}` : "/learning";

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <nav className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-medium text-stone-600 hover:text-stone-900"
          >
            AI Daily
          </Link>
          <Link
            href="/learning"
            className="text-sm font-medium text-stone-600 hover:text-stone-900"
          >
            Learning
          </Link>
        </nav>

        <h1 className="mb-6 text-2xl font-semibold text-stone-900">
          Progress
        </h1>

        <div className="space-y-4">
          <ProgressOverview
            completedCount={progress.completedLessonIds.length}
            totalCount={10}
            percent={courseProgressPercent}
          />
          <div className="grid grid-cols-2 gap-4">
            <StreakDisplay streakDays={progress.streakDays} />
            <StatsCard
              label="Average quiz score"
              value={
                averageQuizScore !== null
                  ? `${averageQuizScore}/5`
                  : "—"
              }
            />
          </div>
          <Link
            href={resumeLink}
            className="inline-flex items-center justify-center rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2"
          >
            Resume Learning
          </Link>
        </div>
      </div>
    </div>
  );
}
