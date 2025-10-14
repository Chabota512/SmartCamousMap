import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function RoomCardSkeleton() {
  return (
    <Card className="p-4 shadow-sm" data-testid="skeleton-room-card">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
          <Skeleton className="h-4 w-40 mb-3" />
          
          <div className="flex items-center gap-3 mb-2">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-4 w-12" />
          </div>
          
          <Skeleton className="h-3 w-24 mt-2" />
        </div>
        
        <Skeleton className="h-9 w-9 rounded-md" />
      </div>
    </Card>
  );
}
