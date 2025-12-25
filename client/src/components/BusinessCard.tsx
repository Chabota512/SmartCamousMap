import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navigation, MessageCircle, Heart, MapPin, Clock } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useAuthModal } from "@/contexts/AuthContext";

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
  const { openAuthModal } = useAuthModal();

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
          title: "Login required to save favorites",
          description: "Create an account or sign in to save businesses you care about",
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

  return (
    <Card className="p-3 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg" data-testid={`card-business-${id}`}>
      <div className="flex gap-2">
        <Avatar className="h-12 w-12 rounded-lg">
          <AvatarImage src={logo} alt={name} />
          <AvatarFallback className="rounded-lg bg-primary text-primary-foreground text-xs">
            {name.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1 mb-1">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate text-sm" data-testid={`text-business-name-${id}`}>{name}</h3>
              <Badge variant="secondary" className="text-[11px] mt-0.5">{category}</Badge>
            </div>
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
          
          {description && (
            <p className="text-xs text-muted-foreground line-clamp-2 mb-1.5">{description}</p>
          )}
          
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground mb-2">
            <div className="flex items-center gap-0.5">
              <Clock className="h-3 w-3" />
              <span>{hours}</span>
            </div>
            {distance && (
              <div className="flex items-center gap-0.5">
                <MapPin className="h-3 w-3" />
                <span>{distance}</span>
              </div>
            )}
          </div>
          
          <div className="flex gap-1.5">
            <Button
              size="sm"
              variant="outline"
              onClick={onChat}
              className="flex-1"
              data-testid={`button-chat-${id}`}
            >
              <MessageCircle className="h-3.5 w-3.5 mr-1.5" />
              Chat
            </Button>
            <Button
              size="sm"
              onClick={onNavigate}
              className="flex-1"
              data-testid={`button-navigate-business-${id}`}
            >
              <Navigation className="h-3.5 w-3.5 mr-1.5" />
              Navigate
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
