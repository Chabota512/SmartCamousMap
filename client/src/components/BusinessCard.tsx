import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navigation, MessageCircle, Heart, MapPin, Clock } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useLocation } from "wouter";

export interface BusinessCardProps {
  id: string;
  name: string;
  category: string;
  logo?: string;
  hours: string;
  distance?: string;
  description?: string;
  isFavorited?: boolean;
  onNavigate?: () => void;
  onChat?: () => void;
}

export function BusinessCard({ id, name, category, logo, hours, distance, description, isFavorited = false, onNavigate, onChat }: BusinessCardProps) {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const toggleFavoriteMutation = useMutation({
    mutationFn: async () => {
      if (isFavorited) {
        await apiRequest("DELETE", `/api/favorites/businesses/${id}`);
      } else {
        await apiRequest("POST", `/api/favorites/businesses/${id}`);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites/businesses'] });
      queryClient.invalidateQueries({ queryKey: ['/api/businesses'] });
      toast({
        title: isFavorited ? "Removed from favorites" : "Added to favorites",
        description: isFavorited ? `${name} has been removed from your favorites` : `${name} has been added to your favorites`,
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

  return (
    <Card className="p-4 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg" data-testid={`card-business-${id}`}>
      <div className="flex gap-4">
        <Avatar className="h-16 w-16 rounded-lg">
          <AvatarImage src={logo} alt={name} />
          <AvatarFallback className="rounded-lg bg-primary text-primary-foreground">
            {name.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate" data-testid={`text-business-name-${id}`}>{name}</h3>
              <Badge variant="secondary" className="text-xs mt-1">{category}</Badge>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 flex-shrink-0"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavoriteMutation.mutate();
              }}
              disabled={toggleFavoriteMutation.isPending}
              data-testid={`button-favorite-${id}`}
            >
              <Heart className={`h-4 w-4 ${isFavorited ? 'fill-destructive text-destructive' : ''}`} />
            </Button>
          </div>
          
          {description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{description}</p>
          )}
          
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{hours}</span>
            </div>
            {distance && (
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                <span>{distance}</span>
              </div>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={onChat}
              className="flex-1"
              data-testid={`button-chat-${id}`}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Chat
            </Button>
            <Button
              size="sm"
              onClick={onNavigate}
              className="flex-1"
              data-testid={`button-navigate-business-${id}`}
            >
              <Navigation className="h-4 w-4 mr-2" />
              Navigate
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
