import { BusinessCard } from "@/components/BusinessCard";
import { SearchBar } from "@/components/SearchBar";
import { useState, useEffect } from "react";
import { BusinessCardSkeleton } from "@/components/skeletons/BusinessCardSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { Store } from "lucide-react";

const mockBusinesses = [
  {
    id: '1',
    name: 'Campus Cafe',
    category: 'Food & Drinks',
    hours: '7:00 AM - 7:00 PM',
    distance: '150m away',
    description: 'Fresh coffee, nshima, snacks and light meals. Student discounts!'
  },
  {
    id: '2',
    name: 'CBU Bookshop',
    category: 'Books & Stationery',
    hours: '8:00 AM - 5:00 PM',
    distance: '180m away',
    description: 'Textbooks, printing services, and school supplies'
  },
  {
    id: '3',
    name: 'Student Cafeteria',
    category: 'Food & Drinks',
    hours: '6:00 AM - 8:00 PM',
    distance: '220m away',
    description: 'Affordable meals and snacks for CBU students'
  },
  {
    id: '4',
    name: 'Jambo Cafe',
    category: 'Food & Drinks',
    hours: '8:00 AM - 6:00 PM',
    distance: '190m away',
    description: 'Fast food, drinks, and study-friendly atmosphere'
  },
  {
    id: '5',
    name: 'CBU Print & Copy',
    category: 'Services',
    hours: '8:00 AM - 6:00 PM',
    distance: '140m away',
    description: 'Quick printing, photocopying, and binding services'
  },
  {
    id: '6',
    name: 'Campus Shop',
    category: 'Retail',
    hours: '8:00 AM - 6:00 PM',
    distance: '200m away',
    description: 'Groceries, toiletries, and daily essentials'
  },
];

export default function BusinessesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredBusinesses = mockBusinesses.filter(business =>
    business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    business.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    business.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleClearSearch = () => {
    setSearchQuery("");
  };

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
        {isLoading ? (
          <>
            {[...Array(6)].map((_, i) => (
              <BusinessCardSkeleton key={i} />
            ))}
          </>
        ) : filteredBusinesses.length > 0 ? (
          filteredBusinesses.map(business => (
            <BusinessCard
              key={business.id}
              {...business}
              onNavigate={() => console.log('Navigate to', business.name)}
              onChat={() => console.log('Chat with', business.name)}
            />
          ))
        ) : (
          <EmptyState
            icon={Store}
            title="No Businesses Found"
            description="Try searching with different keywords or browse all businesses"
            action={{
              label: "View All Businesses",
              onClick: handleClearSearch
            }}
          />
        )}
      </div>
    </div>
  );
}
