import { RoomCard } from "@/components/RoomCard";
import { SearchBar } from "@/components/SearchBar";
import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RoomCardSkeleton } from "@/components/skeletons/RoomCardSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { DoorOpen } from "lucide-react";

const mockRooms = [
  {
    id: '1',
    roomNumber: 'SOE-G12',
    building: 'School of Engineering',
    status: 'free' as const,
    ratings: { quietness: 9, groupFriendly: 7, lighting: 8 },
    distance: '85m away'
  },
  {
    id: '2',
    roomNumber: 'SOS-201',
    building: 'School of Science',
    status: 'occupied' as const,
    ratings: { quietness: 6, groupFriendly: 9, lighting: 7 },
    distance: '150m away'
  },
  {
    id: '3',
    roomNumber: 'LIB-201',
    building: 'Main Library',
    status: 'free' as const,
    ratings: { quietness: 10, groupFriendly: 5, lighting: 9 },
    distance: '120m away'
  },
  {
    id: '4',
    roomNumber: 'SOB-305',
    building: 'School of Business',
    status: 'unknown' as const,
    ratings: { quietness: 7, groupFriendly: 8, lighting: 6 },
    distance: '240m away'
  },
  {
    id: '5',
    roomNumber: 'LIB-G05',
    building: 'Main Library',
    status: 'free' as const,
    ratings: { quietness: 10, groupFriendly: 4, lighting: 9 },
    distance: '130m away'
  },
  {
    id: '6',
    roomNumber: 'SOE-202',
    building: 'School of Engineering',
    status: 'free' as const,
    ratings: { quietness: 8, groupFriendly: 8, lighting: 7 },
    distance: '95m away'
  },
];

export default function RoomsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredRooms = mockRooms.filter(room => {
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
              {...room}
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
