import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Heart, Settings, LogOut, DoorOpen, Store, Calendar } from "lucide-react";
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

export default function ProfilePage({ onNavigateToSettings }: { onNavigateToSettings?: () => void }) {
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
    <div className="flex flex-col h-full overflow-y-auto pb-20">
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                {user?.profileImageUrl && (
                  <AvatarImage src={user.profileImageUrl} alt={user.firstName || 'User'} />
                )}
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-semibold" data-testid="text-username">
                  {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : 'CBU Student'}
                </h2>
                <p className="text-sm text-muted-foreground">{user?.email || 'student@cbu.ac.zm'}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => window.location.href = '/api/logout'}
                  data-testid="button-logout"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Log Out
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="font-semibold mb-4">Quick Stats</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div 
                className="cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition-colors" 
                onClick={() => scrollToSection(roomsRef)}
                data-testid="stat-favorite-rooms"
              >
                <div className="text-2xl font-bold text-primary" data-testid="text-favorite-rooms-count">{favoriteRooms.length}</div>
                <div className="text-xs text-muted-foreground">Fav Rooms</div>
              </div>
              <div 
                className="cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition-colors" 
                onClick={() => scrollToSection(businessesRef)}
                data-testid="stat-favorite-businesses"
              >
                <div className="text-2xl font-bold text-primary" data-testid="text-favorite-businesses-count">{favoriteBusinesses.length}</div>
                <div className="text-xs text-muted-foreground">Fav Businesses</div>
              </div>
              <div 
                className="cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition-colors" 
                onClick={() => scrollToSection(eventsRef)}
                data-testid="stat-favorite-events"
              >
                <div className="text-2xl font-bold text-primary" data-testid="text-favorite-events-count">{favoriteEvents.length}</div>
                <div className="text-xs text-muted-foreground">Fav Events</div>
              </div>
              <div 
                className="cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition-colors" 
                onClick={() => scrollToSection(registeredRef)}
                data-testid="stat-registered-events"
              >
                <div className="text-2xl font-bold text-primary" data-testid="text-registered-events-count">{registeredEvents.length}</div>
                <div className="text-xs text-muted-foreground">Registered</div>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <div ref={roomsRef}>
              <h3 className="font-semibold mb-3 flex items-center gap-2 pt-2">
                <DoorOpen className="h-5 w-5" />
                Favorite Rooms
              </h3>
              {loadingRooms ? (
                <div className="space-y-3">
                  {[...Array(2)].map((_, i) => (
                    <RoomCardSkeleton key={i} />
                  ))}
                </div>
              ) : favoriteRooms.length > 0 ? (
                <div className="space-y-3" data-testid="list-favorite-rooms">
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
                  title="No Favorite Rooms"
                  description="Start adding rooms to your favorites to see them here"
                />
              )}
            </div>

            <div ref={businessesRef}>
              <h3 className="font-semibold mb-3 flex items-center gap-2 pt-2">
                <Store className="h-5 w-5" />
                Favorite Businesses
              </h3>
              {loadingBusinesses ? (
                <div className="space-y-3">
                  {[...Array(2)].map((_, i) => (
                    <BusinessCardSkeleton key={i} />
                  ))}
                </div>
              ) : favoriteBusinesses.length > 0 ? (
                <div className="space-y-3" data-testid="list-favorite-businesses">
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
                  title="No Favorite Businesses"
                  description="Start adding businesses to your favorites to see them here"
                />
              )}
            </div>

            <div ref={eventsRef}>
              <h3 className="font-semibold mb-3 flex items-center gap-2 pt-2">
                <Heart className="h-5 w-5" />
                Favorite Events
              </h3>
              {loadingEvents ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[...Array(3)].map((_, i) => (
                    <EventCardSkeleton key={i} />
                  ))}
                </div>
              ) : favoriteEvents.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="list-favorite-events">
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
                  title="No Favorite Events"
                  description="Start adding events to your favorites to see them here"
                />
              )}
            </div>

            <div ref={registeredRef}>
              <h3 className="font-semibold mb-3 flex items-center gap-2 pt-2">
                <Calendar className="h-5 w-5" />
                Registered Events
              </h3>
              {loadingRegisteredEvents ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[...Array(3)].map((_, i) => (
                    <EventCardSkeleton key={i} />
                  ))}
                </div>
              ) : registeredEvents.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="list-registered-events">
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
                  title="No Registered Events"
                  description="Register for events to see them here"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
