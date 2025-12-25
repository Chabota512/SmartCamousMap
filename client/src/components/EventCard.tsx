import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Heart, UserPlus, UserMinus } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useAuthModal } from "@/contexts/AuthContext";

export interface EventCardProps {
  id: string;
  title: string;
  organizer: string;
  date: string;
  time: string;
  location: string;
  attendees?: number;
  category: string;
  image?: string;
  isFavorited?: boolean;
  isRegistered?: boolean;
  onViewDetails?: () => void;
}

export function EventCard({ id, title, organizer, date, time, location, attendees, category, image, isFavorited = false, isRegistered = false, onViewDetails }: EventCardProps) {
  const { toast } = useToast();
  const { openAuthModal } = useAuthModal();

  const { data: attendeeCountData } = useQuery<{ count: number }>({
    queryKey: ['/api/events', id, 'attendees', 'count'],
    queryFn: async () => {
      const response = await fetch(`/api/events/${id}/attendees/count`);
      if (!response.ok) throw new Error('Failed to fetch attendee count');
      return response.json();
    },
  });

  const attendeeCount = attendeeCountData?.count ?? attendees ?? 0;

  const toggleFavoriteMutation = useMutation({
    mutationFn: async () => {
      if (isFavorited) {
        await apiRequest("DELETE", `/api/favorites/events/${id}`);
      } else {
        await apiRequest("POST", `/api/favorites/events/${id}`);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites/events'] });
      queryClient.invalidateQueries({ queryKey: ['/api/events'] });
      toast({
        title: isFavorited ? "Removed from favorites" : "Added to favorites",
        description: isFavorited ? `${title} has been removed from your favorites` : `${title} has been added to your favorites`,
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Login required to save favorites",
          description: "Create an account or sign in to save events you care about",
        });
        openAuthModal();
      } else {
        toast({
          title: "Error",
          description: "Failed to update favorites",
          variant: "destructive",
        });
      }
    },
  });

  const toggleRegistrationMutation = useMutation({
    mutationFn: async () => {
      if (isRegistered) {
        await apiRequest("DELETE", `/api/events/${id}/register`);
      } else {
        await apiRequest("POST", `/api/events/${id}/register`);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/events/registered'] });
      queryClient.invalidateQueries({ queryKey: ['/api/events', id, 'attendees', 'count'] });
      queryClient.invalidateQueries({ queryKey: ['/api/events', id, 'is-registered'] });
      queryClient.invalidateQueries({ queryKey: ['/api/events'] });
      toast({
        title: isRegistered ? "Unregistered from event" : "Registered for event",
        description: isRegistered ? `You have been unregistered from ${title}` : `You are now registered for ${title}`,
      });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Login required to register",
          description: "Create an account or sign in to register for events",
        });
        openAuthModal();
      } else {
        toast({
          title: "Error",
          description: isRegistered ? "Failed to unregister from event" : "Failed to register for event",
          variant: "destructive",
        });
      }
    },
  });
  return (
    <Card className="overflow-hidden shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg" data-testid={`card-event-${id}`}>
      {image && (
        <div className="h-24 w-full bg-muted overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-3">
        <div className="flex items-start justify-between gap-1 mb-1">
          <h3 className="font-semibold line-clamp-1 text-sm" data-testid={`text-event-title-${id}`}>{title}</h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Badge variant="secondary" className="text-[11px]">{category}</Badge>
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavoriteMutation.mutate();
              }}
              disabled={toggleFavoriteMutation.isPending}
              data-testid={`button-favorite-${id}`}
            >
              <Heart className={`h-3.5 w-3.5 ${isFavorited ? 'fill-destructive text-destructive' : ''}`} />
            </Button>
          </div>
        </div>
        
        <p className="text-xs text-muted-foreground mb-2">by {organizer}</p>
        
        <div className="space-y-1 mb-2">
          <div className="flex items-center gap-1.5 text-xs">
            <Calendar className="h-3 w-3 text-muted-foreground" />
            <span>{date} • {time}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <MapPin className="h-3 w-3 text-muted-foreground" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <Users className="h-3 w-3 text-muted-foreground" />
            <span data-testid={`text-attendee-count-${id}`}>{attendeeCount} attending</span>
          </div>
        </div>
        
        <div className="flex gap-1.5">
          {onViewDetails && (
            <Button
              size="sm"
              variant="outline"
              className="flex-1"
              onClick={onViewDetails}
              data-testid={`button-view-event-${id}`}
            >
              View Details
            </Button>
          )}
          <Button
            size="sm"
            variant={isRegistered ? "secondary" : "default"}
            className={onViewDetails ? "flex-1" : "w-full"}
            onClick={(e) => {
              e.stopPropagation();
              toggleRegistrationMutation.mutate();
            }}
            disabled={toggleRegistrationMutation.isPending}
            data-testid={`button-register-${id}`}
          >
            {toggleRegistrationMutation.isPending ? (
              isRegistered ? "Unregistering..." : "Registering..."
            ) : (
              <>
                {isRegistered ? (
                  <>
                    <UserMinus className="h-3.5 w-3.5 mr-1.5" />
                    Unregister
                  </>
                ) : (
                  <>
                    <UserPlus className="h-3.5 w-3.5 mr-1.5" />
                    Register
                  </>
                )}
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}
