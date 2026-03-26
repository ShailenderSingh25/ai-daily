export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description: string;
  durationMinutes: number;
  content: string;
  keyTakeaways: string[];
  order: number;
}

export interface QuizQuestion {
  id: string;
  questionText: string;
  options: string[];
  correctIndex: number;
}

export interface Quiz {
  lessonId: string;
  questions: QuizQuestion[];
}

export interface UserProgress {
  completedLessonIds: string[];
  quizScores: Record<string, number>;
  lastCompletedDate: string | null;
  streakDays: number;
  completedDates: string[];
}
