"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  getLessonBySlug,
  getNextLesson,
} from "@/lib/data/lessons";
import { getQuizByLessonId } from "@/lib/data/quizzes";
import { LessonContent } from "@/components/learning/LessonContent";
import { Quiz } from "@/components/learning/Quiz";
import { QuizResult } from "@/components/learning/QuizResult";
import { useProgress } from "@/lib/hooks/useProgress";

type View = "content" | "quiz" | "result";

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const [view, setView] = useState<View>("content");
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const { recordQuizScore } = useProgress();

  const lesson = useMemo(() => getLessonBySlug(slug), [slug]);
  const quiz = useMemo(
    () => (lesson ? getQuizByLessonId(lesson.id) : undefined),
    [lesson]
  );
  const nextLesson = useMemo(
    () => (lesson ? getNextLesson(lesson) : null),
    [lesson]
  );
  const nextLessonHref = nextLesson ? `/learning/${nextLesson.slug}` : null;

  if (!lesson) {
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
          <p className="text-stone-600">Lesson not found.</p>
          <Link
            href="/learning"
            className="mt-4 inline-block text-sm font-medium text-stone-600 hover:text-stone-900"
          >
            ← Back to lessons
          </Link>
        </div>
      </div>
    );
  }

  const handleTakeQuiz = () => setView("quiz");
  const handleBackToContent = () => setView("content");
  const handleQuizComplete = (score: number) => {
    recordQuizScore(lesson.id, score);
    setQuizScore(score);
    setView("result");
  };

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

        {view === "content" && (
          <LessonContent
            lesson={lesson}
            onBack={() => router.push("/learning")}
            onTakeQuiz={handleTakeQuiz}
          />
        )}

        {view === "quiz" && quiz && (
          <Quiz
            quiz={quiz}
            lessonTitle={lesson.title}
            onBack={handleBackToContent}
            onComplete={handleQuizComplete}
          />
        )}

        {view === "result" && quizScore !== null && quiz && (
          <div className="space-y-4">
            <Link
              href="/learning"
              className="text-sm font-medium text-stone-600 hover:text-stone-900"
            >
              ← Back to lessons
            </Link>
            <QuizResult
              score={quizScore}
              total={quiz.questions.length}
              nextLessonHref={nextLessonHref}
            />
          </div>
        )}
      </div>
    </div>
  );
}
