import { useState, useEffect } from "react";
import { CampusMap, MapLocation } from "@/components/CampusMap";
import { SearchBar } from "@/components/SearchBar";
import { MapControls } from "@/components/MapControls";
import { LocationDetailSheet } from "@/components/LocationDetailSheet";
import { RoomRatingDialog } from "@/components/RoomRatingDialog";
import { Skeleton } from "@/components/ui/skeleton";

const mockLocations: MapLocation[] = [
  {
    id: '1',
    name: 'School of Engineering (SOE)',
    type: 'building',
    coordinates: [-12.8406, 28.2293],
    description: 'Engineering complex with labs and lecture halls'
  },
  {
    id: '2',
    name: 'SOE-G12',
    type: 'room',
    coordinates: [-12.8416, 28.2303],
    status: 'free',
    description: 'Computer Lab',
    details: '40 workstations, projector, AC'
  },
  {
    id: '3',
    name: 'SOS-201',
    type: 'room',
    coordinates: [-12.8396, 28.2283],
    status: 'occupied',
    description: 'Lecture Hall',
    details: '100 seating capacity'
  },
  {
    id: '4',
    name: 'Campus Cafe',
    type: 'business',
    coordinates: [-12.8396, 28.2293],
    description: 'Coffee, snacks & light meals',
    details: 'Student discounts available'
  },
  {
    id: '5',
    name: 'Main Library',
    type: 'building',
    coordinates: [-12.8386, 28.2293],
    description: 'CBU Main Library with study areas'
  },
  {
    id: '6',
    name: 'LIB-201',
    type: 'room',
    coordinates: [-12.8389, 28.2296],
    status: 'free',
    description: 'Group study room',
    details: 'Whiteboard, 10-person table'
  },
  {
    id: '7',
    name: 'CBU Bookshop',
    type: 'business',
    coordinates: [-12.8409, 28.2290],
    description: 'Textbooks & stationery',
    details: 'Open 8 AM - 5 PM'
  },
  {
    id: '8',
    name: 'School of Business (SOB)',
    type: 'building',
    coordinates: [-12.8399, 28.2305],
    description: 'Business studies and MBA programs'
  },
  {
    id: '9',
    name: 'Student Center',
    type: 'building',
    coordinates: [-12.8403, 28.2288],
    description: 'Student activities and services hub'
  },
];

export default function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [ratingDialogOpen, setRatingDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleLocationClick = (location: MapLocation) => {
    setSelectedLocation(location);
    setSheetOpen(true);
  };

  const handleRateRoom = () => {
    setSheetOpen(false);
    setRatingDialogOpen(true);
  };

  const filteredLocations = searchQuery
    ? mockLocations.filter(loc => 
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : mockLocations;

  return (
    <div className="relative h-full">
      {isLoading ? (
        <div className="h-full w-full flex items-center justify-center bg-muted/20">
          <div className="text-center space-y-4">
            <Skeleton className="h-16 w-16 rounded-full mx-auto" data-testid="skeleton-map-loader" />
            <p className="text-sm text-muted-foreground">Loading map...</p>
          </div>
        </div>
      ) : (
        <>
          <div className="absolute top-4 left-4 right-4 z-[1000]">
            <SearchBar onSearch={setSearchQuery} />
          </div>

          <MapControls
            onZoomIn={() => console.log('Zoom in')}
            onZoomOut={() => console.log('Zoom out')}
            onLocate={() => console.log('Locate user')}
            onLayerSwitch={() => console.log('Switch layer')}
          />

          <CampusMap
            locations={filteredLocations}
            center={[-12.8406, 28.2293]}
            userLocation={[-12.8406, 28.2293]}
            onLocationClick={handleLocationClick}
          />
        </>
      )}

      <LocationDetailSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        location={selectedLocation}
        onNavigate={() => console.log('Navigate to', selectedLocation?.name)}
        onRate={selectedLocation?.type === 'room' ? handleRateRoom : undefined}
      />

      {selectedLocation?.type === 'room' && (
        <RoomRatingDialog
          open={ratingDialogOpen}
          onOpenChange={setRatingDialogOpen}
          roomNumber={selectedLocation.name}
          building={selectedLocation.description || ''}
          onSubmit={(ratings) => console.log('Submitted ratings:', ratings)}
        />
      )}
    </div>
  );
}
