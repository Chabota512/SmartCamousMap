import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function BusinessCardSkeleton() {
  return (
    <Card className="p-4 shadow-sm" data-testid="skeleton-business-card">
      <div className="flex gap-4">
        <Skeleton className="h-16 w-16 rounded-lg flex-shrink-0" />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1 min-w-0">
              <Skeleton className="h-5 w-32 mb-2" />
              <Skeleton className="h-4 w-24 rounded-full" />
            </div>
            <Skeleton className="h-8 w-8 rounded-md" />
          </div>
          
          <Skeleton className="h-8 w-full mb-3" />
          
          <div className="flex items-center gap-3 mb-3">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-3 w-20" />
          </div>
          
          <div className="flex gap-2">
            <Skeleton className="h-8 flex-1 rounded-md" />
            <Skeleton className="h-8 flex-1 rounded-md" />
          </div>
        </div>
      </div>
    </Card>
  );
}
