"use client";

import Link from "next/link";
import { LessonList } from "@/components/learning/LessonList";

export default function LearningPage() {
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
            href="/dashboard"
            className="text-sm font-medium text-stone-600 hover:text-stone-900"
          >
            Dashboard
          </Link>
        </nav>

        <LessonList />
      </div>
    </div>
  );
}
