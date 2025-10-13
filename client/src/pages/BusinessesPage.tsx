import { BusinessCard } from "@/components/BusinessCard";
import { SearchBar } from "@/components/SearchBar";
import { useState } from "react";

const mockBusinesses = [
  {
    id: '1',
    name: 'Campus Cafe',
    category: 'Food & Drinks',
    hours: '8:00 AM - 8:00 PM',
    distance: '150m away',
    description: 'Fresh coffee, pastries, and light meals. Student discount available!'
  },
  {
    id: '2',
    name: 'Tech Print Shop',
    category: 'Stationery',
    hours: '9:00 AM - 6:00 PM',
    distance: '320m away',
    description: 'Printing, binding, and school supplies at great prices'
  },
  {
    id: '3',
    name: 'BookHub',
    category: 'Books',
    hours: '10:00 AM - 7:00 PM',
    distance: '280m away',
    description: 'Textbooks, novels, and study materials. Buy or rent!'
  },
  {
    id: '4',
    name: 'QuickBites',
    category: 'Food & Drinks',
    hours: '11:00 AM - 9:00 PM',
    distance: '410m away',
    description: 'Fast food, pizza, and healthy options for students on the go'
  },
  {
    id: '5',
    name: 'Campus Gym',
    category: 'Fitness',
    hours: '6:00 AM - 10:00 PM',
    distance: '520m away',
    description: 'Student fitness center with modern equipment and classes'
  },
];

export default function BusinessesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBusinesses = mockBusinesses.filter(business =>
    business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    business.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    business.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 space-y-4 border-b bg-background">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-serif font-bold">Businesses</h1>
        </div>
        <SearchBar 
          onSearch={setSearchQuery} 
          placeholder="Search businesses..."
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20 lg:pb-4">
        {filteredBusinesses.length > 0 ? (
          filteredBusinesses.map(business => (
            <BusinessCard
              key={business.id}
              {...business}
              onNavigate={() => console.log('Navigate to', business.name)}
              onChat={() => console.log('Chat with', business.name)}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">No businesses found</p>
            <p className="text-sm text-muted-foreground mt-1">Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
