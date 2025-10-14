import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function EventCardSkeleton() {
  return (
    <Card className="overflow-hidden shadow-sm" data-testid="skeleton-event-card">
      <Skeleton className="h-32 w-full rounded-none" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-16 rounded-full" />
        </div>
        
        <Skeleton className="h-4 w-32 mb-3" />
        
        <div className="space-y-2 mb-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        
        <Skeleton className="h-8 w-full rounded-md" />
      </div>
    </Card>
  );
}
