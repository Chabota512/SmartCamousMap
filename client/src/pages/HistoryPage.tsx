import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ArrowLeft, DoorOpen, Store, Calendar, MapPin } from "lucide-react";
import type { Room, Business, Event, Location } from "@shared/schema";
import { format } from "date-fns";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function HistoryPage({ onBack }: { onBack?: () => void }) {
  const { data: registeredEvents = [], isLoading: loadingEvents } = useQuery<Event[]>({
    queryKey: ['/api/events/registered'],
  });

  const { data: favoriteRooms = [], isLoading: loadingRooms } = useQuery<Room[]>({
    queryKey: ['/api/favorites/rooms'],
  });

  const { data: favoriteBusinesses = [], isLoading: loadingBusinesses } = useQuery<Business[]>({
    queryKey: ['/api/favorites/businesses'],
  });

  const { data: pinnedLocations = [], isLoading: loadingLocations } = useQuery<Location[]>({
    queryKey: ['/api/locations'],
  });

  return (
    <div className="flex flex-col h-full bg-muted/30 overflow-hidden">
      <header className="p-4 border-b bg-background sticky top-0 z-50 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => onBack?.()} data-testid="button-back">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-bold">Activity History</h1>
      </header>

      <Tabs defaultValue="rooms" className="flex-1 flex overflow-hidden">
        <div className="w-16 sm:w-40 border-r bg-background flex flex-col">
          <TabsList className="flex flex-col h-auto bg-transparent p-2 gap-2">
            <TabsTrigger 
              value="rooms" 
              className="w-full justify-start gap-2 h-10 px-2 sm:px-3 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
              data-testid="tab-rooms"
            >
              <DoorOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Rooms</span>
            </TabsTrigger>
            <TabsTrigger 
              value="businesses" 
              className="w-full justify-start gap-2 h-10 px-2 sm:px-3 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
              data-testid="tab-businesses"
            >
              <Store className="h-4 w-4" />
              <span className="hidden sm:inline">Businesses</span>
            </TabsTrigger>
            <TabsTrigger 
              value="events" 
              className="w-full justify-start gap-2 h-10 px-2 sm:px-3 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
              data-testid="tab-events"
            >
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:inline">Events</span>
            </TabsTrigger>
            <TabsTrigger 
              value="map" 
              className="w-full justify-start gap-2 h-10 px-2 sm:px-3 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
              data-testid="tab-map"
            >
              <MapPin className="h-4 w-4" />
              <span className="hidden sm:inline">Map Pins</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-y-auto p-4 pb-20">
          <TabsContent value="rooms" className="mt-0 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Favorite Rooms</h2>
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{favoriteRooms.length}</span>
            </div>
            <div className="space-y-2">
              {loadingRooms ? (
                <div className="h-20 bg-muted animate-pulse rounded-lg" />
              ) : favoriteRooms.length > 0 ? (
                favoriteRooms.map(room => (
                  <Card key={room.id} className="p-3 shadow-sm border-none flex justify-between items-center" data-testid={`history-room-${room.id}`}>
                    <div>
                      <div className="font-semibold text-sm">{room.roomNumber}</div>
                      <div className="text-xs text-muted-foreground">{room.building}</div>
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {room.createdAt ? format(new Date(room.createdAt), 'MMM d, yyyy') : ''}
                    </div>
                  </Card>
                ))
              ) : (
                <p className="text-sm text-muted-foreground italic">No favorite rooms yet.</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="businesses" className="mt-0 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Favorite Shops</h2>
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{favoriteBusinesses.length}</span>
            </div>
            <div className="space-y-2">
              {loadingBusinesses ? (
                <div className="h-20 bg-muted animate-pulse rounded-lg" />
              ) : favoriteBusinesses.length > 0 ? (
                favoriteBusinesses.map(biz => (
                  <Card key={biz.id} className="p-3 shadow-sm border-none flex justify-between items-center" data-testid={`history-biz-${biz.id}`}>
                    <div>
                      <div className="font-semibold text-sm">{biz.name}</div>
                      <div className="text-xs text-muted-foreground">{biz.category}</div>
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {biz.createdAt ? format(new Date(biz.createdAt), 'MMM d, yyyy') : ''}
                    </div>
                  </Card>
                ))
              ) : (
                <p className="text-sm text-muted-foreground italic">No favorite shops yet.</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="events" className="mt-0 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Registrations</h2>
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{registeredEvents.length}</span>
            </div>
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
                <p className="text-sm text-muted-foreground italic">No event registrations yet.</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="map" className="mt-0 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">My Pinned Locations</h2>
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{pinnedLocations.length}</span>
            </div>
            <div className="space-y-2">
              {loadingLocations ? (
                <div className="h-20 bg-muted animate-pulse rounded-lg" />
              ) : pinnedLocations.length > 0 ? (
                pinnedLocations.map(loc => (
                  <Card key={loc.id} className="p-3 shadow-sm border-none flex justify-between items-center" data-testid={`history-loc-${loc.id}`}>
                    <div>
                      <div className="font-semibold text-sm">{loc.name}</div>
                      <div className="text-xs text-muted-foreground">{loc.type}</div>
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {loc.createdAt ? format(new Date(loc.createdAt), 'MMM d, yyyy') : ''}
                    </div>
                  </Card>
                ))
              ) : (
                <p className="text-sm text-muted-foreground italic">No pinned locations yet.</p>
              )}
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
