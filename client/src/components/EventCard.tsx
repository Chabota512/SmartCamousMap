import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users } from "lucide-react";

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
  onViewDetails?: () => void;
}

export function EventCard({ id, title, organizer, date, time, location, attendees, category, image, onViewDetails }: EventCardProps) {
  return (
    <Card className="overflow-hidden shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg" data-testid={`card-event-${id}`}>
      {image && (
        <div className="h-32 w-full bg-muted overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold line-clamp-1" data-testid={`text-event-title-${id}`}>{title}</h3>
          <Badge variant="secondary" className="text-xs flex-shrink-0">{category}</Badge>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3">by {organizer}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{date} • {time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{location}</span>
          </div>
          {attendees && (
            <div className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span>{attendees} attending</span>
            </div>
          )}
        </div>
        
        <Button
          size="sm"
          className="w-full"
          onClick={onViewDetails}
          data-testid={`button-view-event-${id}`}
        >
          View Details
        </Button>
      </div>
    </Card>
  );
}
