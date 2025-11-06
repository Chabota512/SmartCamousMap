import { EventCard } from "@/components/EventCard";
import { SearchBar } from "@/components/SearchBar";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { EventCardSkeleton } from "@/components/skeletons/EventCardSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { Calendar } from "lucide-react";
import type { Event } from "@shared/schema";

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: events = [], isLoading } = useQuery<Event[]>({
    queryKey: ['/api/events'],
  });

  const { data: favoriteEvents = [] } = useQuery<Event[]>({
    queryKey: ['/api/favorites/events'],
    retry: false,
  });

  const { data: registeredEvents = [] } = useQuery<Event[]>({
    queryKey: ['/api/events/registered'],
    retry: false,
  });

  const favoriteEventIds = useMemo(() => new Set(favoriteEvents.map(e => e.id)), [favoriteEvents]);
  const registeredEventIds = useMemo(() => new Set(registeredEvents.map(e => e.id)), [registeredEvents]);

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  return (
    <div className="flex flex-col h-full pb-20">
      <div className="p-4 space-y-4 border-b bg-background">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-serif font-bold">Events</h1>
        </div>
        <SearchBar 
          onSearch={setSearchQuery} 
          placeholder="Search events..."
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-20 lg:pb-4">
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <EventCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map(event => (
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
            icon={Calendar}
            title="No Events Found"
            description="Check back later or try different search terms"
            action={{
              label: "Browse All Events",
              onClick: handleClearSearch
            }}
          />
        )}
      </div>
    </div>
  );
}