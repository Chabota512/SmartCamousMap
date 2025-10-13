import { EventCard } from '../EventCard';

export default function EventCardExample() {
  return (
    <div className="p-4 grid gap-4 md:grid-cols-2">
      <EventCard
        id="1"
        title="Tech Talk: AI in Education"
        organizer="CS Department"
        date="Oct 20, 2025"
        time="2:00 PM"
        location="Main Auditorium"
        attendees={145}
        category="Workshop"
        onViewDetails={() => console.log('View Tech Talk details')}
      />
      <EventCard
        id="2"
        title="Campus Fest 2025"
        organizer="Student Council"
        date="Oct 25, 2025"
        time="10:00 AM"
        location="Central Grounds"
        attendees={523}
        category="Festival"
        onViewDetails={() => console.log('View Campus Fest details')}
      />
    </div>
  );
}
