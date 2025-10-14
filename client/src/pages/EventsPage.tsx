import { EventCard } from "@/components/EventCard";
import { SearchBar } from "@/components/SearchBar";
import { useState, useEffect } from "react";
import { EventCardSkeleton } from "@/components/skeletons/EventCardSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { Calendar } from "lucide-react";

const mockEvents = [
  {
    id: '1',
    title: 'Engineering Expo 2025',
    organizer: 'School of Engineering',
    date: 'Oct 20, 2025',
    time: '2:00 PM',
    location: 'SOE Main Hall',
    attendees: 245,
    category: 'Workshop'
  },
  {
    id: '2',
    title: 'CBU Cultural Festival',
    organizer: 'Student Union',
    date: 'Oct 25, 2025',
    time: '10:00 AM',
    location: 'Main Grounds',
    attendees: 850,
    category: 'Festival'
  },
  {
    id: '3',
    title: 'Mining Industry Career Fair',
    organizer: 'Career Services',
    date: 'Oct 22, 2025',
    time: '9:00 AM',
    location: 'Student Center',
    attendees: 420,
    category: 'Career'
  },
  {
    id: '4',
    title: 'Innovation & Entrepreneurship Summit',
    organizer: 'Business Incubator',
    date: 'Oct 28, 2025',
    time: '1:00 PM',
    location: 'School of Business',
    attendees: 156,
    category: 'Competition'
  },
  {
    id: '5',
    title: 'Environmental Sustainability Week',
    organizer: 'CBU Green Society',
    date: 'Nov 1, 2025',
    time: '8:00 AM',
    location: 'Campus-wide',
    attendees: 380,
    category: 'Campaign'
  },
  {
    id: '6',
    title: 'Science & Technology Symposium',
    organizer: 'School of Science',
    date: 'Nov 5, 2025',
    time: '10:00 AM',
    location: 'SOS Auditorium',
    attendees: 198,
    category: 'Academic'
  },
];

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredEvents = mockEvents.filter(event =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  return (
    <div className="flex flex-col h-full">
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
                {...event}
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
