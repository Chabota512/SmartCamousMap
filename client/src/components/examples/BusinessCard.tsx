import { BusinessCard } from '../BusinessCard';

export default function BusinessCardExample() {
  return (
    <div className="p-4 space-y-4">
      <BusinessCard
        id="1"
        name="Campus Cafe"
        category="Food & Drinks"
        hours="8:00 AM - 8:00 PM"
        distance="150m away"
        description="Fresh coffee, pastries, and light meals. Student discount available!"
        onNavigate={() => console.log('Navigate to Campus Cafe')}
        onChat={() => console.log('Chat with Campus Cafe')}
      />
      <BusinessCard
        id="2"
        name="Tech Print Shop"
        category="Stationery"
        hours="9:00 AM - 6:00 PM"
        distance="320m away"
        description="Printing, binding, and school supplies"
        onNavigate={() => console.log('Navigate to Tech Print')}
        onChat={() => console.log('Chat with Tech Print')}
      />
    </div>
  );
}
