import { useState } from "react";
import { CampusMap, MapLocation } from "@/components/CampusMap";
import { SearchBar } from "@/components/SearchBar";
import { MapControls } from "@/components/MapControls";
import { LocationDetailSheet } from "@/components/LocationDetailSheet";
import { RoomRatingDialog } from "@/components/RoomRatingDialog";

const mockLocations: MapLocation[] = [
  {
    id: '1',
    name: 'Engineering Building',
    type: 'building',
    coordinates: [-1.9355377, 30.0618715],
    description: 'Main engineering complex with labs and lecture halls'
  },
  {
    id: '2',
    name: 'Lab B-302',
    type: 'room',
    coordinates: [-1.9365377, 30.0628715],
    status: 'free',
    description: 'Computer Lab',
    details: '40 workstations, projector, AC'
  },
  {
    id: '3',
    name: 'Room A-105',
    type: 'room',
    coordinates: [-1.9345377, 30.0598715],
    status: 'occupied',
    description: 'Lecture Hall',
    details: '100 seating capacity'
  },
  {
    id: '4',
    name: 'Campus Cafe',
    type: 'business',
    coordinates: [-1.9345377, 30.0608715],
    description: 'Coffee, pastries & light meals',
    details: 'Student discounts available'
  },
  {
    id: '5',
    name: 'Library Block',
    type: 'building',
    coordinates: [-1.9335377, 30.0618715],
    description: 'Main library and study spaces'
  },
  {
    id: '6',
    name: 'Study Room L-201',
    type: 'room',
    coordinates: [-1.9338377, 30.0620715],
    status: 'free',
    description: 'Group study room',
    details: 'Whiteboard, 8-person table'
  },
  {
    id: '7',
    name: 'Tech Print Shop',
    type: 'business',
    coordinates: [-1.9358377, 30.0615715],
    description: 'Printing & stationery',
    details: 'Open 9 AM - 6 PM'
  },
];

export default function MapPage() {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [ratingDialogOpen, setRatingDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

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
        center={[-1.9355377, 30.0618715]}
        userLocation={[-1.9355377, 30.0618715]}
        onLocationClick={handleLocationClick}
      />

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
