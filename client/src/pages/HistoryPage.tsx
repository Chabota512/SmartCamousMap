import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { History, Calendar, Star, Heart, ArrowLeft } from "lucide-react";
import type { Room, Business, Event, RoomRating } from "@shared/schema";
import { format } from "date-fns";

export default function HistoryPage({ onBack }: { onBack?: () => void }) {
  const [, setLocation] = useLocation();

  const { data: registeredEvents = [], isLoading: loadingEvents } = useQuery<Event[]>({
    queryKey: ['/api/events/registered'],
  });

  const { data: favoriteRooms = [], isLoading: loadingRooms } = useQuery<Room[]>({
    queryKey: ['/api/favorites/rooms'],
  });

  const { data: favoriteBusinesses = [], isLoading: loadingBusinesses } = useQuery<Business[]>({
    queryKey: ['/api/favorites/businesses'],
  });

  const { data: favoriteEvents = [], isLoading: loadingFavEvents } = useQuery<Event[]>({
    queryKey: ['/api/favorites/events'],
  });

  return (
    <div className="flex flex-col h-full bg-muted/30 overflow-y-auto pb-20">
      <header className="p-4 border-b bg-background sticky top-0 z-50 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => onBack?.()} data-testid="button-back">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-bold">Activity History</h1>
      </header>

      <div className="p-4 space-y-6">
        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            Event Registrations
          </h2>
          <div className="space-y-2">
            {loadingEvents ? (
              <div className="h-20 bg-muted animate-pulse rounded-lg" />
            ) : registeredEvents.length > 0 ? (
              registeredEvents.map(event => (
                <Card key={event.id} className="p-3 shadow-sm border-none flex justify-between items-center" data-testid={`history-event-${event.id}`}>
                  <div>
                    <div className="font-semibold text-sm">{event.title}</div>
                    <div className="text-xs text-muted-foreground">{event.date} at {event.time}</div>
                  </div>
                  <div className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                    Registered
                  </div>
                </Card>
              ))
            ) : (
              <p className="text-sm text-muted-foreground px-1">No event registrations found.</p>
            )}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Heart className="h-4 w-4 text-primary" />
            Favorites History
          </h2>
          <div className="space-y-2">
            {[...favoriteRooms, ...favoriteBusinesses, ...favoriteEvents].sort((a: any, b: any) => 
              new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
            ).slice(0, 10).map((item: any) => (
              <Card key={item.id} className="p-3 shadow-sm border-none flex justify-between items-center" data-testid={`history-fav-${item.id}`}>
                <div>
                  <div className="font-semibold text-sm">{item.title || item.name || item.roomNumber}</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-tight">
                    {'roomNumber' in item ? 'Room' : 'name' in item ? 'Business' : 'Event'}
                  </div>
                </div>
                <div className="text-[10px] text-muted-foreground">
                  {item.createdAt ? format(new Date(item.createdAt), 'MMM d, yyyy') : ''}
                </div>
              </Card>
            ))}
            {!loadingRooms && !loadingBusinesses && !loadingFavEvents && favoriteRooms.length === 0 && favoriteBusinesses.length === 0 && favoriteEvents.length === 0 && (
              <p className="text-sm text-muted-foreground px-1">No favorites history found.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
