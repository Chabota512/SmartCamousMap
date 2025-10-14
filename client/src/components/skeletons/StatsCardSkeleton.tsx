import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function StatsCardSkeleton() {
  return (
    <Card className="p-4 text-center shadow-sm" data-testid="skeleton-stats-card">
      <Skeleton className="h-8 w-12 mx-auto mb-2" />
      <Skeleton className="h-3 w-20 mx-auto" />
    </Card>
  );
}
