import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface ProgressOverviewProps {
  completedCount: number;
  totalCount: number;
  percent: number;
}

export function ProgressOverview({
  completedCount,
  totalCount,
  percent,
}: ProgressOverviewProps) {
  return (
    <Card>
      <p className="text-sm font-medium text-stone-500">Course progress</p>
      <p className="mt-1 text-2xl font-semibold text-stone-900">
        {percent}%
      </p>
      <p className="text-sm text-stone-600">
        {completedCount} / {totalCount} lessons
      </p>
      <div className="mt-3">
        <ProgressBar value={percent} max={100} />
      </div>
    </Card>
  );
}
