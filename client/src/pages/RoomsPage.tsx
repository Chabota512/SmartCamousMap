import { RoomCard } from "@/components/RoomCard";
import { SearchBar } from "@/components/SearchBar";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RoomCardSkeleton } from "@/components/skeletons/RoomCardSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { DoorOpen } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Room } from "@shared/schema";

export default function RoomsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const { data: rooms = [], isLoading } = useQuery<Room[]>({
    queryKey: ['/api/rooms'],
  });

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         room.building.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || room.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const handleClearFilters = () => {
    setSearchQuery("");
    setActiveTab("all");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 space-y-4 border-b bg-background">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-serif font-bold">Find Rooms</h1>
        </div>
        <SearchBar 
          onSearch={setSearchQuery} 
          placeholder="Search rooms or buildings..."
        />
        
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full">
            <TabsTrigger value="all" className="flex-1" data-testid="tab-all-rooms">All</TabsTrigger>
            <TabsTrigger value="free" className="flex-1" data-testid="tab-free-rooms">Free</TabsTrigger>
            <TabsTrigger value="occupied" className="flex-1" data-testid="tab-occupied-rooms">Occupied</TabsTrigger>
            <TabsTrigger value="unknown" className="flex-1" data-testid="tab-unknown-rooms">Unknown</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20 lg:pb-4">
        {isLoading ? (
          <>
            {[...Array(6)].map((_, i) => (
              <RoomCardSkeleton key={i} />
            ))}
          </>
        ) : filteredRooms.length > 0 ? (
          filteredRooms.map(room => (
            <RoomCard
              key={room.id}
              roomNumber={room.roomNumber}
              building={room.building}
              status={room.status}
              ratings={{ quietness: room.quietness, groupFriendly: room.groupFriendly, lighting: room.lighting }}
              distance={room.distance || undefined}
              onNavigate={() => console.log('Navigate to', room.roomNumber)}
            />
          ))
        ) : (
          <EmptyState
            icon={DoorOpen}
            title="No Rooms Found"
            description="Try adjusting your filters or search for different buildings"
            action={{
              label: "Clear Filters",
              onClick: handleClearFilters
            }}
          />
        )}
      </div>
    </div>
  );
}
