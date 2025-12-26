import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Heart, Settings, LogOut, DoorOpen, Store, Calendar, History } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";
import { RoomCard } from "@/components/RoomCard";
import { BusinessCard } from "@/components/BusinessCard";
import { EventCard } from "@/components/EventCard";
import { RoomCardSkeleton } from "@/components/skeletons/RoomCardSkeleton";
import { BusinessCardSkeleton } from "@/components/skeletons/BusinessCardSkeleton";
import { EventCardSkeleton } from "@/components/skeletons/EventCardSkeleton";
import { EmptyState } from "@/components/EmptyState";
import type { Room, Business, Event, User as UserType } from "@shared/schema";
import { useEffect, useMemo, useRef } from "react";

export default function ProfilePage({ 
  onNavigateToSettings,
  onNavigateToHistory
}: { 
  onNavigateToSettings?: () => void,
  onNavigateToHistory?: () => void
}) {
  const [, setLocation] = useLocation();
  const roomsRef = useRef<HTMLDivElement>(null);
  const businessesRef = useRef<HTMLDivElement>(null);
  const eventsRef = useRef<HTMLDivElement>(null);
  const registeredRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const { data: user } = useQuery<UserType>({
    queryKey: ['/api/auth/user'],
    retry: false,
  });

  const { data: favoriteRooms = [], isLoading: loadingRooms, error: roomsError } = useQuery<Room[]>({
    queryKey: ['/api/favorites/rooms'],
    retry: false,
  });

  const { data: favoriteBusinesses = [], isLoading: loadingBusinesses, error: businessesError } = useQuery<Business[]>({
    queryKey: ['/api/favorites/businesses'],
    retry: false,
  });

  const { data: favoriteEvents = [], isLoading: loadingEvents, error: eventsError } = useQuery<Event[]>({
    queryKey: ['/api/favorites/events'],
    retry: false,
  });

  const { data: registeredEvents = [], isLoading: loadingRegisteredEvents, error: registeredEventsError } = useQuery<Event[]>({
    queryKey: ['/api/events/registered'],
    retry: false,
  });

  const favoriteRoomIds = useMemo(() => new Set(favoriteRooms.map(r => r.id)), [favoriteRooms]);
  const favoriteBusinessIds = useMemo(() => new Set(favoriteBusinesses.map(b => b.id)), [favoriteBusinesses]);
  const favoriteEventIds = useMemo(() => new Set(favoriteEvents.map(e => e.id)), [favoriteEvents]);
  const registeredEventIds = useMemo(() => new Set(registeredEvents.map(e => e.id)), [registeredEvents]);

  useEffect(() => {
    if (roomsError && isUnauthorizedError(roomsError as Error)) {
      setLocation("/");
    }
  }, [roomsError, setLocation]);

  useEffect(() => {
    if (businessesError && isUnauthorizedError(businessesError as Error)) {
      setLocation("/");
    }
  }, [businessesError, setLocation]);

  useEffect(() => {
    if (eventsError && isUnauthorizedError(eventsError as Error)) {
      setLocation("/");
    }
  }, [eventsError, setLocation]);

  useEffect(() => {
    if (registeredEventsError && isUnauthorizedError(registeredEventsError as Error)) {
      setLocation("/");
    }
  }, [registeredEventsError, setLocation]);

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-20 bg-muted/30">
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-4">
          <Card className="p-4 border-none shadow-sm bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-background shadow-sm">
                {user?.profileImageUrl && (
                  <AvatarImage src={user.profileImageUrl} alt={user.firstName || 'User'} />
                )}
                <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold truncate" data-testid="text-username">
                  {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : 'CBU Student'}
                </h2>
                <p className="text-xs text-muted-foreground truncate">{user?.email || 'student@cbu.ac.zm'}</p>
                <div className="flex gap-2 mt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 text-[11px] px-2"
                    onClick={() => onNavigateToHistory?.()}
                    data-testid="button-history"
                  >
                    <History className="h-3.5 w-3.5 mr-1" />
                    See History
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 text-[11px] px-2"
                    onClick={() => window.location.href = '/api/logout'}
                    data-testid="button-logout"
                  >
                    <LogOut className="h-3.5 w-3.5 mr-1" />
                    Log Out
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-3 border-none shadow-sm">
            <div className="grid grid-cols-4 gap-2 text-center">
              <div 
                className="cursor-pointer hover:bg-muted/50 p-1.5 rounded-lg transition-colors group" 
                onClick={() => scrollToSection(roomsRef)}
                data-testid="stat-favorite-rooms"
              >
                <div className="text-lg font-bold text-primary group-hover:scale-110 transition-transform" data-testid="text-favorite-rooms-count">{favoriteRooms.length}</div>
                <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Rooms</div>
              </div>
              <div 
                className="cursor-pointer hover:bg-muted/50 p-1.5 rounded-lg transition-colors group" 
                onClick={() => scrollToSection(businessesRef)}
                data-testid="stat-favorite-businesses"
              >
                <div className="text-lg font-bold text-primary group-hover:scale-110 transition-transform" data-testid="text-favorite-businesses-count">{favoriteBusinesses.length}</div>
                <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Shops</div>
              </div>
              <div 
                className="cursor-pointer hover:bg-muted/50 p-1.5 rounded-lg transition-colors group" 
                onClick={() => scrollToSection(eventsRef)}
                data-testid="stat-favorite-events"
              >
                <div className="text-lg font-bold text-primary group-hover:scale-110 transition-transform" data-testid="text-favorite-events-count">{favoriteEvents.length}</div>
                <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Events</div>
              </div>
              <div 
                className="cursor-pointer hover:bg-muted/50 p-1.5 rounded-lg transition-colors group" 
                onClick={() => scrollToSection(registeredRef)}
                data-testid="stat-registered-events"
              >
                <div className="text-lg font-bold text-primary group-hover:scale-110 transition-transform" data-testid="text-registered-events-count">{registeredEvents.length}</div>
                <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Reg</div>
              </div>
            </div>
          </Card>

          <div className="space-y-6">
            <div ref={roomsRef} className="scroll-mt-4">
              <div className="flex items-center justify-between mb-2 px-1">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                  <DoorOpen className="h-3.5 w-3.5 text-primary" />
                  Favorite Rooms
                </h3>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">{favoriteRooms.length}</span>
              </div>
              {loadingRooms ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[...Array(2)].map((_, i) => (
                    <RoomCardSkeleton key={i} />
                  ))}
                </div>
              ) : favoriteRooms.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-testid="list-favorite-rooms">
                  {favoriteRooms.map(room => (
                    <RoomCard
                      key={room.id}
                      id={room.id}
                      roomNumber={room.roomNumber}
                      building={room.building}
                      status={room.status}
                      ratings={{ quietness: room.quietness, groupFriendly: room.groupFriendly, lighting: room.lighting }}
                      distance={room.distance || undefined}
                      isFavorited={favoriteRoomIds.has(room.id)}
                      onNavigate={() => console.log('Navigate to', room.roomNumber)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Heart}
                  title="No Favorites"
                  description="Add some rooms to your favorites"
                />
              )}
            </div>

            <div ref={businessesRef} className="scroll-mt-4">
              <div className="flex items-center justify-between mb-2 px-1">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                  <Store className="h-3.5 w-3.5 text-primary" />
                  Favorite Shops
                </h3>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">{favoriteBusinesses.length}</span>
              </div>
              {loadingBusinesses ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[...Array(2)].map((_, i) => (
                    <BusinessCardSkeleton key={i} />
                  ))}
                </div>
              ) : favoriteBusinesses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-testid="list-favorite-businesses">
                  {favoriteBusinesses.map(business => (
                    <BusinessCard
                      key={business.id}
                      id={business.id}
                      name={business.name}
                      category={business.category}
                      hours={business.hours}
                      logo={business.logo ?? undefined}
                      distance={business.distance ?? undefined}
                      description={business.description ?? undefined}
                      isFavorited={favoriteBusinessIds.has(business.id)}
                      onNavigate={() => console.log('Navigate to', business.name)}
                      onChat={() => console.log('Chat with', business.name)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Heart}
                  title="No Favorites"
                  description="Add some shops to your favorites"
                />
              )}
            </div>

            <div ref={eventsRef} className="scroll-mt-4">
              <div className="flex items-center justify-between mb-2 px-1">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                  <Heart className="h-3.5 w-3.5 text-primary" />
                  Favorite Events
                </h3>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">{favoriteEvents.length}</span>
              </div>
              {loadingEvents ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[...Array(2)].map((_, i) => (
                    <EventCardSkeleton key={i} />
                  ))}
                </div>
              ) : favoriteEvents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" data-testid="list-favorite-events">
                  {favoriteEvents.map(event => (
                    <EventCard
                      key={event.id}
                      id={event.id}
                      title={event.title}
                      organizer={event.organizer}
                      date={event.date}
                      time={event.time}
                      location={event.location}
                      attendees={event.attendees}
                      category={event.category}
                      image={event.image ?? undefined}
                      isFavorited={favoriteEventIds.has(event.id)}
                      isRegistered={registeredEventIds.has(event.id)}
                      onViewDetails={() => console.log('View details for', event.title)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Heart}
                  title="No Favorites"
                  description="Add some events to your favorites"
                />
              )}
            </div>

            <div ref={registeredRef} className="scroll-mt-4">
              <div className="flex items-center justify-between mb-2 px-1">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  Registered Events
                </h3>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">{registeredEvents.length}</span>
              </div>
              {loadingRegisteredEvents ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[...Array(2)].map((_, i) => (
                    <EventCardSkeleton key={i} />
                  ))}
                </div>
              ) : registeredEvents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" data-testid="list-registered-events">
                  {registeredEvents.map(event => (
                    <EventCard
                      key={event.id}
                      id={event.id}
                      title={event.title}
                      organizer={event.organizer}
                      date={event.date}
                      time={event.time}
                      location={event.location}
                      attendees={event.attendees}
                      category={event.category}
                      image={event.image ?? undefined}
                      isFavorited={favoriteEventIds.has(event.id)}
                      isRegistered={true}
                      onViewDetails={() => console.log('View details for', event.title)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Calendar}
                  title="No Events"
                  description="Register for some events to see them here"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
