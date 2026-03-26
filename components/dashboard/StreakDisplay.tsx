import { Card } from "@/components/ui/Card";

interface StreakDisplayProps {
  streakDays: number;
}

export function StreakDisplay({ streakDays }: StreakDisplayProps) {
  return (
    <Card>
      <p className="text-sm font-medium text-stone-500">Current streak</p>
      <p className="mt-1 text-2xl font-semibold text-stone-900">
        {streakDays} {streakDays === 1 ? "day" : "days"}
      </p>
    </Card>
  );
}
