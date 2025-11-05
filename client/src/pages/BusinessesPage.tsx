import { BusinessCard } from "@/components/BusinessCard";
import { SearchBar } from "@/components/SearchBar";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BusinessCardSkeleton } from "@/components/skeletons/BusinessCardSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { Store } from "lucide-react";
import type { Business } from "@shared/schema";

export default function BusinessesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: businesses = [], isLoading } = useQuery<Business[]>({
    queryKey: ['/api/businesses'],
  });

  const filteredBusinesses = businesses.filter(business =>
    business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    business.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (business.description?.toLowerCase() || '').includes(searchQuery.toLowerCase())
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
