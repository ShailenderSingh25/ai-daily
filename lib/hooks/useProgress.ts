"use client";

import { useSyncExternalStore } from "react";
import {
  getProgress,
  markLessonCompleted as markCompleted,
  saveQuizScore as saveScore,
} from "@/lib/utils/storage";
import type { UserProgress } from "@/types";

const PROGRESS_EVENT = "ai-daily-progress-update";

const SERVER_SNAPSHOT: UserProgress = {
  completedLessonIds: [],
  quizScores: {},
  lastCompletedDate: null,
  streakDays: 0,
  completedDates: [],
};

let cachedRaw: string | null = null;
let cachedSnapshot: UserProgress = { ...SERVER_SNAPSHOT };

function getSnapshot(): UserProgress {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  const raw = window.localStorage.getItem("ai-daily-progress");
  if (raw === cachedRaw) return cachedSnapshot;
  cachedRaw = raw;
  cachedSnapshot = getProgress();
  return cachedSnapshot;
}

function subscribe(callback: () => void) {
  const onUpdate = () => {
    cachedRaw = null;
    callback();
  };
  window.addEventListener(PROGRESS_EVENT, onUpdate);
  return () => window.removeEventListener(PROGRESS_EVENT, onUpdate);
}

function notifyProgress() {
  if (typeof window !== "undefined")
    window.dispatchEvent(new Event(PROGRESS_EVENT));
}

export function useProgress() {
  const progress = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => SERVER_SNAPSHOT
  );

  const completeLesson = (lessonId: string) => {
    markCompleted(lessonId);
    notifyProgress();
  };

  const recordQuizScore = (lessonId: string, score: number) => {
    saveScore(lessonId, score);
    notifyProgress();
  };

  const courseProgressPercent =
    progress.completedLessonIds.length > 0
      ? Math.round((progress.completedLessonIds.length / 10) * 100)
      : 0;

  const completedScores = Object.entries(progress.quizScores).map(
    ([, s]) => s
  );
  const averageQuizScore =
    completedScores.length > 0
      ? Math.round(
          completedScores.reduce((a, b) => a + b, 0) / completedScores.length
        )
      : null;

  return {
    progress,
    completeLesson,
    recordQuizScore,
    courseProgressPercent,
    averageQuizScore,
  };
}
