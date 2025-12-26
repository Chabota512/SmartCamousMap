import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ArrowLeft, DoorOpen, Store, Calendar, MapPin } from "lucide-react";
import type { Room, Business, Event, Location, VisitedItem } from "@shared/schema";
import { format } from "date-fns";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function HistoryPage({ onBack }: { onBack?: () => void }) {
  const { data: visitedRooms = [], isLoading: loadingRooms } = useQuery<VisitedItem[]>({
    queryKey: ['/api/history', { type: 'room' }],
  });

  const { data: rooms = [] } = useQuery<Room[]>({
    queryKey: ['/api/rooms'],
  });

  const getRoomDetails = (roomId: string) => rooms.find(r => r.id === roomId);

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
              <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Visited Rooms</h2>
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">{visitedRooms.length}</span>
            </div>
            <div className="space-y-2">
              {loadingRooms ? (
                <div className="h-20 bg-muted animate-pulse rounded-lg" />
              ) : visitedRooms.length > 0 ? (
                visitedRooms.map(visit => {
                  const room = getRoomDetails(visit.itemId);
                  return (
                    <Card key={visit.id} className="p-3 shadow-sm border-none flex justify-between items-center" data-testid={`history-room-${visit.id}`}>
                      <div>
                        <div className="font-semibold text-sm">{room?.roomNumber || 'Room ' + visit.itemId}</div>
                        <div className="text-xs text-muted-foreground">{room?.building || 'Campus Building'}</div>
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        {format(new Date(visit.visitedAt), 'MMM d, HH:mm')}
                      </div>
                    </Card>
                  );
                })
              ) : (
                <p className="text-sm text-muted-foreground italic">No visited rooms yet.</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="businesses" className="mt-0 space-y-4">
            <p className="text-sm text-muted-foreground italic">Coming soon: Business visit history.</p>
          </TabsContent>

          <TabsContent value="events" className="mt-0 space-y-4">
            <p className="text-sm text-muted-foreground italic">Coming soon: Event visit history.</p>
          </TabsContent>

          <TabsContent value="map" className="mt-0 space-y-4">
            <p className="text-sm text-muted-foreground italic">Coming soon: Map location visit history.</p>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
