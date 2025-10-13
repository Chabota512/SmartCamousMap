import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navigation, Star, Heart, Clock, MapPin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapLocation } from "./CampusMap";

interface LocationDetailSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  location: MapLocation | null;
  onNavigate?: () => void;
  onRate?: () => void;
}

export function LocationDetailSheet({ open, onOpenChange, location, onNavigate, onRate }: LocationDetailSheetProps) {
  if (!location) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[80vh] sm:h-auto" data-testid="sheet-location-detail">
        <SheetHeader>
          <SheetTitle className="text-left">{location.name}</SheetTitle>
          <SheetDescription className="text-left">
            {location.type === 'room' && 'Study Space'}
            {location.type === 'building' && 'Campus Building'}
            {location.type === 'business' && 'Campus Business'}
          </SheetDescription>
        </SheetHeader>
        
        <div className="mt-6 space-y-4">
          {location.status && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Status:</span>
              <Badge className={`rounded-full ${
                location.status === 'free' ? 'bg-primary/10 text-primary' :
                location.status === 'occupied' ? 'bg-destructive/10 text-destructive' :
                'bg-muted text-muted-foreground'
              }`}>
                <div className={`w-2 h-2 rounded-full mr-1 ${
                  location.status === 'free' ? 'bg-primary' :
                  location.status === 'occupied' ? 'bg-destructive' :
                  'bg-muted-foreground'
                }`} />
                {location.status === 'free' ? 'Free' : location.status === 'occupied' ? 'In Use' : 'Unknown'}
              </Badge>
            </div>
          )}

          {location.description && (
            <div>
              <p className="text-sm text-muted-foreground mb-1">Description</p>
              <p className="text-sm">{location.description}</p>
            </div>
          )}

          {location.details && (
            <div>
              <p className="text-sm text-muted-foreground mb-1">Details</p>
              <p className="text-sm">{location.details}</p>
            </div>
          )}

          <div className="flex gap-2 pt-4">
            <Button className="flex-1" onClick={onNavigate} data-testid="button-navigate-detail">
              <Navigation className="h-4 w-4 mr-2" />
              Navigate
            </Button>
            {location.type === 'room' && onRate && (
              <Button variant="outline" className="flex-1" onClick={onRate} data-testid="button-rate-room">
                <Star className="h-4 w-4 mr-2" />
                Rate Room
              </Button>
            )}
            {location.type === 'business' && (
              <Button variant="outline" size="icon" data-testid="button-favorite">
                <Heart className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
