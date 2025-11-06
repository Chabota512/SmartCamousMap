import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Navigation, Star, Volume2, Users, Lightbulb, Heart } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useLocation } from "wouter";

export interface RoomCardProps {
  id: string;
  roomNumber: string;
  building: string;
  status: 'free' | 'occupied' | 'unknown';
  ratings?: {
    quietness: number;
    groupFriendly: number;
    lighting: number;
  };
  distance?: string;
  isFavorited?: boolean;
  onNavigate?: () => void;
  onRate?: () => void;
}

export function RoomCard({ id, roomNumber, building, status, ratings, distance, isFavorited = false, onNavigate, onRate }: RoomCardProps) {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const toggleFavoriteMutation = useMutation({
    mutationFn: async () => {
      if (isFavorited) {
        await apiRequest("DELETE", `/api/favorites/rooms/${id}`);
      } else {
        await apiRequest("POST", `/api/favorites/rooms/${id}`);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites/rooms'] });
      queryClient.invalidateQueries({ queryKey: ['/api/rooms'] });
      toast({
        title: isFavorited ? "Removed from favorites" : "Added to favorites",
        description: isFavorited ? `${roomNumber} has been removed from your favorites` : `${roomNumber} has been added to your favorites`,
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Authentication required",
          description: "Please log in to save favorites",
          variant: "destructive",
        });
        setLocation("/");
      } else {
        toast({
          title: "Error",
          description: "Failed to update favorites",
          variant: "destructive",
        });
      }
    },
  });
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
    <Card className="p-3 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg cursor-pointer" data-testid={`card-room-${roomNumber}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-mono font-semibold" data-testid={`text-room-number-${roomNumber}`}>{roomNumber}</h3>
            <Badge className={`rounded-full text-[11px] ${statusColors[status]}`} data-testid={`badge-status-${roomNumber}`}>
              <div className={`w-1.5 h-1.5 rounded-full mr-1 ${
                status === 'free' ? 'bg-primary' :
                status === 'occupied' ? 'bg-destructive' :
                'bg-muted-foreground'
              }`} />
              {statusText[status]}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">{building}</p>
          
          {ratings && (
            <div className="flex items-center gap-2 mt-1.5">
              <div className="flex items-center gap-0.5">
                <Volume2 className="h-3 w-3 text-muted-foreground" />
                <span className="text-[11px]">{ratings.quietness}/10</span>
              </div>
              <div className="flex items-center gap-0.5">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span className="text-[11px]">{ratings.groupFriendly}/10</span>
              </div>
              <div className="flex items-center gap-0.5">
                <Lightbulb className="h-3 w-3 text-muted-foreground" />
                <span className="text-[11px]">{ratings.lighting}/10</span>
              </div>
            </div>
          )}
          
          {distance && (
            <p className="text-[11px] text-muted-foreground mt-1">{distance}</p>
          )}
        </div>
        
        <div className="flex flex-col gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavoriteMutation.mutate();
            }}
            disabled={toggleFavoriteMutation.isPending}
            data-testid={`button-favorite-${id}`}
          >
            <Heart className={`h-3.5 w-3.5 ${isFavorited ? 'fill-destructive text-destructive' : ''}`} />
          </Button>
          {onRate && (
            <Button
              size="icon"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation();
                onRate();
              }}
              data-testid={`button-rate-${id}`}
            >
              <Star className="h-3.5 w-3.5" />
            </Button>
          )}
          <Button
            size="icon"
            variant="ghost"
            onClick={onNavigate}
            data-testid={`button-navigate-${roomNumber}`}
          >
            <Navigation className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
