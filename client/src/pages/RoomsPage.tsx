import { RoomCard } from "@/components/RoomCard";
import { SearchBar } from "@/components/SearchBar";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const mockRooms = [
  {
    id: '1',
    roomNumber: 'B-302',
    building: 'Engineering Block',
    status: 'free' as const,
    ratings: { quietness: 9, groupFriendly: 7, lighting: 8 },
    distance: '120m away'
  },
  {
    id: '2',
    roomNumber: 'A-105',
    building: 'Science Complex',
    status: 'occupied' as const,
    ratings: { quietness: 6, groupFriendly: 9, lighting: 7 },
    distance: '250m away'
  },
  {
    id: '3',
    roomNumber: 'L-201',
    building: 'Library Block',
    status: 'free' as const,
    ratings: { quietness: 10, groupFriendly: 5, lighting: 9 },
    distance: '180m away'
  },
  {
    id: '4',
    roomNumber: 'C-401',
    building: 'Arts Building',
    status: 'unknown' as const,
    ratings: { quietness: 7, groupFriendly: 8, lighting: 6 },
    distance: '340m away'
  },
  {
    id: '5',
    roomNumber: 'D-105',
    building: 'Business School',
    status: 'free' as const,
    ratings: { quietness: 8, groupFriendly: 9, lighting: 8 },
    distance: '420m away'
  },
];

export default function RoomsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredRooms = mockRooms.filter(room => {
    const matchesSearch = room.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         room.building.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || room.status === activeTab;
    return matchesSearch && matchesTab;
  });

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
        {filteredRooms.length > 0 ? (
          filteredRooms.map(room => (
            <RoomCard
              key={room.id}
              {...room}
              onNavigate={() => console.log('Navigate to', room.roomNumber)}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-muted-foreground">No rooms found</p>
            <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search</p>
          </div>
        )}
      </div>
    </div>
  );
}
