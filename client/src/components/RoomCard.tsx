import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Navigation, Star, Volume2, Users, Lightbulb } from "lucide-react";

export interface RoomCardProps {
  roomNumber: string;
  building: string;
  status: 'free' | 'occupied' | 'unknown';
  ratings?: {
    quietness: number;
    groupFriendly: number;
    lighting: number;
  };
  distance?: string;
  onNavigate?: () => void;
}

export function RoomCard({ roomNumber, building, status, ratings, distance, onNavigate }: RoomCardProps) {
  const statusColors = {
    free: 'bg-primary/10 text-primary',
    occupied: 'bg-destructive/10 text-destructive',
    unknown: 'bg-muted text-muted-foreground'
  };

  const statusText = {
    free: 'Free',
    occupied: 'In Use',
    unknown: 'Unknown'
  };

  return (
    <Card className="p-4 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg cursor-pointer" data-testid={`card-room-${roomNumber}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-mono font-semibold" data-testid={`text-room-number-${roomNumber}`}>{roomNumber}</h3>
            <Badge className={`rounded-full ${statusColors[status]}`} data-testid={`badge-status-${roomNumber}`}>
              <div className={`w-2 h-2 rounded-full mr-1 ${
                status === 'free' ? 'bg-primary' :
                status === 'occupied' ? 'bg-destructive' :
                'bg-muted-foreground'
              }`} />
              {statusText[status]}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{building}</p>
          
          {ratings && (
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1">
                <Volume2 className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs">{ratings.quietness}/10</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs">{ratings.groupFriendly}/10</span>
              </div>
              <div className="flex items-center gap-1">
                <Lightbulb className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs">{ratings.lighting}/10</span>
              </div>
            </div>
          )}
          
          {distance && (
            <p className="text-xs text-muted-foreground mt-2">{distance}</p>
          )}
        </div>
        
        <Button
          size="icon"
          variant="ghost"
          onClick={onNavigate}
          data-testid={`button-navigate-${roomNumber}`}
        >
          <Navigation className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
