import type { UserProgress } from "@/types";

const STORAGE_KEY = "ai-daily-progress";

const defaultProgress: UserProgress = {
  completedLessonIds: [],
  quizScores: {},
  lastCompletedDate: null,
  streakDays: 0,
  completedDates: [],
};

function getTodayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function parseStored(data: string | null): UserProgress {
  if (!data) return { ...defaultProgress };
  try {
    const parsed = JSON.parse(data) as UserProgress;
    return {
      completedLessonIds: parsed.completedLessonIds ?? [],
      quizScores: parsed.quizScores ?? {},
      lastCompletedDate: parsed.lastCompletedDate ?? null,
      streakDays: parsed.streakDays ?? 0,
      completedDates: parsed.completedDates ?? [],
    };
  } catch {
    return { ...defaultProgress };
  }
}

export function getProgress(): UserProgress {
  if (typeof window === "undefined") return { ...defaultProgress };
  return parseStored(window.localStorage.getItem(STORAGE_KEY));
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function markLessonCompleted(lessonId: string): void {
  const progress = getProgress();
  if (progress.completedLessonIds.includes(lessonId)) return;
  const completedLessonIds = [...progress.completedLessonIds, lessonId];
  const today = getTodayISO();
  let completedDates = [...progress.completedDates];
  if (!completedDates.includes(today)) completedDates.push(today);
  completedDates.sort();

  let streakDays = progress.streakDays;
  const lastCompleted = progress.lastCompletedDate;
  if (lastCompleted !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayISO = yesterday.toISOString().slice(0, 10);
    if (!lastCompleted || lastCompleted === yesterdayISO) {
      streakDays = lastCompleted === yesterdayISO ? progress.streakDays + 1 : 1;
    } else {
      streakDays = 1;
    }
  }

  saveProgress({
    ...progress,
    completedLessonIds,
    completedDates,
    lastCompletedDate: today,
    streakDays,
  });
}

export function saveQuizScore(lessonId: string, score: number): void {
  const progress = getProgress();
  saveProgress({
    ...progress,
    quizScores: { ...progress.quizScores, [lessonId]: score },
  });
  markLessonCompleted(lessonId);
}
