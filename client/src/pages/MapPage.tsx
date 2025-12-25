import { useState, useRef, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { CampusMap, MapLocation, CampusMapHandle } from "@/components/CampusMap";
import { SearchBar } from "@/components/SearchBar";
import { MapControls } from "@/components/MapControls";
import { LocationDetailSheet } from "@/components/LocationDetailSheet";
import { RoomRatingDialog } from "@/components/RoomRatingDialog";
import { AddLocationDialog } from "@/components/AddLocationDialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Building2, DoorOpen, Store, MapPin } from "lucide-react";
import type { Location } from "@shared/schema";
import { useAuth } from "@/hooks/useAuth";

function getLocationIcon(type: 'building' | 'room' | 'business') {
  switch (type) {
    case 'building':
      return <Building2 className="w-4 h-4" />;
    case 'room':
      return <DoorOpen className="w-4 h-4" />;
    case 'business':
      return <Store className="w-4 h-4" />;
  }
}

function getLocationTypeLabel(type: 'building' | 'room' | 'business') {
  switch (type) {
    case 'building':
      return 'Building';
    case 'room':
      return 'Room';
    case 'business':
      return 'Business';
  }
}

export default function MapPage() {
  const mapRef = useRef<CampusMapHandle>(null);
  const { user } = useAuth();
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [ratingDialogOpen, setRatingDialogOpen] = useState(false);
  const [addLocationDialogOpen, setAddLocationDialogOpen] = useState(false);
  const [clickedCoordinates, setClickedCoordinates] = useState<[number, number] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [userLocation, setUserLocation] = useState<[number, number] | undefined>(undefined);
  const [mapCenter, setMapCenter] = useState<[number, number] | undefined>(undefined);
  const [isGettingLocation, setIsGettingLocation] = useState(true);
  const [selectedTypes, setSelectedTypes] = useState(
    new Set<'building' | 'room' | 'business'>(['building', 'room', 'business'])
  );

  const { data: locations = [], isLoading } = useQuery<Location[]>({
    queryKey: ['/api/locations'],
    refetchInterval: 10000, // Poll every 10 seconds to optimize bandwidth on mobile
  });

  // Set default map center without requesting location automatically
  useEffect(() => {
    // Default to Kigali, Rwanda (or change to your campus location)
    const defaultCenter: [number, number] = [-1.9441, 30.0619];
    setMapCenter(defaultCenter);
    setIsGettingLocation(false);
  }, []);

  const mapLocations: MapLocation[] = locations.map(loc => ({
    id: loc.id,
    name: loc.name,
    type: loc.type,
    coordinates: [parseFloat(loc.latitude), parseFloat(loc.longitude)],
    status: loc.status || undefined,
    description: loc.description || undefined,
    details: loc.details || undefined,
  }));

  const handleLocationClick = (location: MapLocation) => {
    setSelectedLocation(location);
    setSheetOpen(true);
  };

  const handleRateRoom = () => {
    setSheetOpen(false);
    setRatingDialogOpen(true);
  };

  const handleMapClick = (coordinates: [number, number]) => {
    if (user?.role === 'admin') {
      setClickedCoordinates(coordinates);
      setAddLocationDialogOpen(true);
    }
  };

  const toggleType = (type: 'building' | 'room' | 'business') => {
    const newTypes = new Set(selectedTypes);
    if (newTypes.has(type)) {
      newTypes.delete(type);
    } else {
      newTypes.add(type);
    }
    setSelectedTypes(newTypes);
  };

  const filteredLocations = mapLocations.filter(loc => {
    const matchesType = selectedTypes.has(loc.type);
    
    if (!matchesType) return false;
    
    if (!searchQuery.trim()) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      loc.name.toLowerCase().includes(query) ||
      loc.description?.toLowerCase().includes(query) ||
      loc.type.toLowerCase().includes(query)
    );
  });

  return (
    <div className="h-full w-full relative pb-20">
      {isLoading || isGettingLocation || !mapCenter ? (
        <div className="h-full w-full flex items-center justify-center bg-muted/20">
          <div className="text-center space-y-4">
            <Skeleton className="h-16 w-16 rounded-full mx-auto" data-testid="skeleton-map-loader" />
            <p className="text-sm text-muted-foreground">
              {isGettingLocation ? 'Getting your location...' : 'Loading map...'}
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="absolute top-4 left-4 right-20 z-[1000] space-y-2">
            <SearchBar onSearch={setSearchQuery} />
            
            <div className="flex gap-2 flex-wrap">
              <Badge
                variant={selectedTypes.has('building') ? 'default' : 'outline'}
                className="toggle-elevate cursor-pointer"
                onClick={() => toggleType('building')}
                data-testid="filter-building"
              >
                <Building2 className="w-3 h-3 mr-1" />
                Buildings
              </Badge>
              <Badge
                variant={selectedTypes.has('room') ? 'default' : 'outline'}
                className="toggle-elevate cursor-pointer"
                onClick={() => toggleType('room')}
                data-testid="filter-room"
              >
                <DoorOpen className="w-3 h-3 mr-1" />
                Rooms
              </Badge>
              <Badge
                variant={selectedTypes.has('business') ? 'default' : 'outline'}
                className="toggle-elevate cursor-pointer"
                onClick={() => toggleType('business')}
                data-testid="filter-business"
              >
                <Store className="w-3 h-3 mr-1" />
                Businesses
              </Badge>
            </div>

            {searchQuery && filteredLocations.length > 0 && (
              <div className="bg-background/95 backdrop-blur-sm rounded-lg border shadow-lg p-4 text-sm">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <p className="text-muted-foreground font-medium">
                    Found {filteredLocations.length} location{filteredLocations.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {filteredLocations.slice(0, 5).map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => handleLocationClick(loc)}
                      className="w-full text-left p-3 rounded-md hover:bg-muted/70 active:bg-muted transition-colors border border-transparent hover:border-border/50"
                      data-testid={`result-location-${loc.id}`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2 flex-1">
                          <div className="text-muted-foreground flex-shrink-0">
                            {getLocationIcon(loc.type)}
                          </div>
                          <p className="font-semibold text-sm leading-tight">{loc.name}</p>
                        </div>
                        <Badge variant="secondary" className="flex-shrink-0 text-xs">
                          {getLocationTypeLabel(loc.type)}
                        </Badge>
                      </div>
                      {loc.description && (
                        <p className="text-xs text-muted-foreground ml-6">{loc.description}</p>
                      )}
                    </button>
                  ))}
                  {filteredLocations.length > 5 && (
                    <p className="text-xs text-muted-foreground text-center pt-2 pb-1">
                      and {filteredLocations.length - 5} more...
                    </p>
                  )}
                </div>
              </div>
            )}
            {searchQuery && filteredLocations.length === 0 && (
              <div className="bg-background/95 backdrop-blur-sm rounded-lg border shadow-lg p-3 text-sm">
                <p className="text-muted-foreground">No locations found</p>
              </div>
            )}
          </div>

          <MapControls
            onZoomIn={() => mapRef.current?.zoomIn()}
            onZoomOut={() => mapRef.current?.zoomOut()}
            onLocate={() => mapRef.current?.centerOnUser()}
            onLayerSwitch={() => mapRef.current?.switchLayer()}
          />

          <CampusMap
            ref={mapRef}
            locations={filteredLocations}
            center={mapCenter}
            userLocation={userLocation}
            onLocationClick={handleLocationClick}
            adminMode={user?.role === 'admin' || false}
            onMapClick={handleMapClick}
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
          roomId={selectedLocation.id}
          roomNumber={selectedLocation.name}
          building={selectedLocation.description || ''}
        />
      )}

      {user?.role === 'admin' && (
        <AddLocationDialog
          open={addLocationDialogOpen}
          onOpenChange={setAddLocationDialogOpen}
          coordinates={clickedCoordinates}
        />
      )}
    </div>
  );
}