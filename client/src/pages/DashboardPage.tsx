import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, DoorOpen, Store, Calendar, Navigation, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";
import { StatsCardSkeleton } from "@/components/skeletons/StatsCardSkeleton";
import { RoomCardSkeleton } from "@/components/skeletons/RoomCardSkeleton";
import { BusinessCardSkeleton } from "@/components/skeletons/BusinessCardSkeleton";
import { EventCardSkeleton } from "@/components/skeletons/EventCardSkeleton";

interface DashboardPageProps {
  onNavigateToMap: () => void;
  onNavigateToRooms: () => void;
  onNavigateToBusinesses: () => void;
  onNavigateToEvents: () => void;
}

export default function DashboardPage({
  onNavigateToMap,
  onNavigateToRooms,
  onNavigateToBusinesses,
  onNavigateToEvents
}: DashboardPageProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-20 lg:pb-4">
      {/* Header Stats */}
      <div className="p-6 bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <h1 className="text-2xl font-serif font-bold mb-6">Welcome Back!</h1>
        
        <div className="grid grid-cols-3 gap-3">
          {isLoading ? (
            <>
              <StatsCardSkeleton />
              <StatsCardSkeleton />
              <StatsCardSkeleton />
            </>
          ) : (
            <>
              <Card className="p-4 text-center shadow-sm">
                <div className="text-3xl font-bold text-primary">12</div>
                <div className="text-xs text-muted-foreground mt-1">Available Rooms</div>
              </Card>
              <Card className="p-4 text-center shadow-sm">
                <div className="text-3xl font-bold text-secondary">8</div>
                <div className="text-xs text-muted-foreground mt-1">Nearby Businesses</div>
              </Card>
              <Card className="p-4 text-center shadow-sm">
                <div className="text-3xl font-bold text-chart-3">5</div>
                <div className="text-xs text-muted-foreground mt-1">Events Today</div>
              </Card>
            </>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-6">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <Button
            size="lg"
            onClick={onNavigateToMap}
            className="h-24 flex-col gap-2 hover-elevate active-elevate-2"
            data-testid="button-quick-map"
          >
            <MapPin className="h-6 w-6" />
            <span className="text-sm">View Map</span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onNavigateToRooms}
            className="h-24 flex-col gap-2 hover-elevate active-elevate-2"
            data-testid="button-quick-rooms"
          >
            <DoorOpen className="h-6 w-6" />
            <span className="text-sm">Find Rooms</span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onNavigateToBusinesses}
            className="h-24 flex-col gap-2 hover-elevate active-elevate-2"
            data-testid="button-quick-businesses"
          >
            <Store className="h-6 w-6" />
            <span className="text-sm">Businesses</span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onNavigateToEvents}
            className="h-24 flex-col gap-2 hover-elevate active-elevate-2"
            data-testid="button-quick-events"
          >
            <Calendar className="h-6 w-6" />
            <span className="text-sm">Events</span>
          </Button>
        </div>
      </div>

      {/* Nearby Available Rooms */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Available Rooms Nearby</h2>
          <Button variant="ghost" size="sm" onClick={onNavigateToRooms} data-testid="button-view-all-rooms">
            View All
          </Button>
        </div>
        <div className="space-y-3">
          {isLoading ? (
            <>
              <RoomCardSkeleton />
              <RoomCardSkeleton />
            </>
          ) : (
            <>
              <Card className="p-4 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-mono font-semibold">SOS-G12</h3>
                      <Badge className="bg-primary/10 text-primary">
                        <div className="w-2 h-2 rounded-full bg-primary mr-1" />
                        Free
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">School of Science Building</p>
                    <p className="text-xs text-muted-foreground mt-1">85m away</p>
                  </div>
                  <Button size="icon" variant="ghost" onClick={onNavigateToMap}>
                    <Navigation className="h-4 w-4" />
                  </Button>
                </div>
              </Card>

              <Card className="p-4 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-mono font-semibold">LIB-201</h3>
                      <Badge className="bg-primary/10 text-primary">
                        <div className="w-2 h-2 rounded-full bg-primary mr-1" />
                        Free
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Main Library</p>
                    <p className="text-xs text-muted-foreground mt-1">120m away</p>
                  </div>
                  <Button size="icon" variant="ghost" onClick={onNavigateToMap}>
                    <Navigation className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </>
          )}
        </div>
      </div>

      {/* Featured Businesses */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Featured Businesses</h2>
          <Button variant="ghost" size="sm" onClick={onNavigateToBusinesses} data-testid="button-view-all-businesses">
            View All
          </Button>
        </div>
        <div className="space-y-3">
          {isLoading ? (
            <>
              <BusinessCardSkeleton />
              <BusinessCardSkeleton />
            </>
          ) : (
            <>
              <Card className="p-4 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Store className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">Campus Cafe</h3>
                    <p className="text-sm text-muted-foreground">Open • 150m away</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={onNavigateToBusinesses}>
                    Visit
                  </Button>
                </div>
              </Card>

              <Card className="p-4 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Store className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">CBU Bookshop</h3>
                    <p className="text-sm text-muted-foreground">Open • 280m away</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={onNavigateToBusinesses}>
                    Visit
                  </Button>
                </div>
              </Card>
            </>
          )}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Upcoming Events</h2>
          <Button variant="ghost" size="sm" onClick={onNavigateToEvents} data-testid="button-view-all-events">
            View All
          </Button>
        </div>
        {isLoading ? (
          <EventCardSkeleton />
        ) : (
          <Card className="p-4 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="flex gap-3">
              <div className="text-center flex-shrink-0">
                <div className="text-2xl font-bold text-primary">20</div>
                <div className="text-xs text-muted-foreground">OCT</div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">Engineering Expo 2025</h3>
                <p className="text-sm text-muted-foreground">School of Engineering • 2:00 PM</p>
                <Badge variant="secondary" className="mt-2 text-xs">Workshop</Badge>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
