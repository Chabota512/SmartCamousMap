import { EventCard } from "@/components/EventCard";
import { SearchBar } from "@/components/SearchBar";
import { useState } from "react";

const mockEvents = [
  {
    id: '1',
    title: 'Tech Talk: AI in Education',
    organizer: 'CS Department',
    date: 'Oct 20, 2025',
    time: '2:00 PM',
    location: 'Main Auditorium',
    attendees: 145,
    category: 'Workshop'
  },
  {
    id: '2',
    title: 'Campus Fest 2025',
    organizer: 'Student Council',
    date: 'Oct 25, 2025',
    time: '10:00 AM',
    location: 'Central Grounds',
    attendees: 523,
    category: 'Festival'
  },
  {
    id: '3',
    title: 'Career Fair',
    organizer: 'Career Services',
    date: 'Oct 22, 2025',
    time: '9:00 AM',
    location: 'Sports Complex',
    attendees: 312,
    category: 'Career'
  },
  {
    id: '4',
    title: 'Startup Pitch Competition',
    organizer: 'Innovation Hub',
    date: 'Oct 28, 2025',
    time: '3:00 PM',
    location: 'Business School',
    attendees: 89,
    category: 'Competition'
  },
  {
    id: '5',
    title: 'Environmental Awareness Week',
    organizer: 'Green Club',
    date: 'Nov 1, 2025',
    time: '8:00 AM',
    location: 'Campus-wide',
    attendees: 267,
    category: 'Campaign'
  },
];

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = mockEvents.filter(event =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
        {filteredEvents.length > 0 ? (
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
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">No events found</p>
            <p className="text-sm text-muted-foreground mt-1">Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
