import { useState, useRef, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { CampusMap, MapLocation, CampusMapHandle } from "@/components/CampusMap";
import { SearchBar } from "@/components/SearchBar";
import { MapControls } from "@/components/MapControls";
import { LocationDetailSheet } from "@/components/LocationDetailSheet";
import { RoomRatingDialog } from "@/components/RoomRatingDialog";
import { AddLocationDialog } from "@/components/AddLocationDialog";
import { Skeleton } from "@/components/ui/skeleton";
import type { Location } from "@shared/schema";
import { useAuth } from "@/hooks/useAuth";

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

  const { data: locations = [], isLoading } = useQuery<Location[]>({
    queryKey: ['/api/locations'],
    refetchInterval: 5000, // Poll every 5 seconds for real-time updates
  });

  // Get user's real location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords: [number, number] = [position.coords.latitude, position.coords.longitude];
          setUserLocation(coords);
          setMapCenter(coords);
          setIsGettingLocation(false);
        },
        (error) => {
          console.error('Geolocation error:', error);
          let fallback: [number, number];
          
          // Provide a better default location (e.g., Kigali, Rwanda - a common campus location)
          // You can change this to your actual campus location
          fallback = [-1.9441, 30.0619]; // Kigali coordinates
          
          if (error.code === error.PERMISSION_DENIED) {
            console.warn('Location permission denied by user');
          } else if (error.code === error.POSITION_UNAVAILABLE) {
            console.warn('Location information unavailable');
          } else if (error.code === error.TIMEOUT) {
            console.warn('Location request timed out');
          }
          
          setMapCenter(fallback);
          setIsGettingLocation(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      console.warn('Geolocation not supported');
      const fallback: [number, number] = [-1.9441, 30.0619];
      setMapCenter(fallback);
      setIsGettingLocation(false);
    }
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
    if (user?.isAdmin) {
      setClickedCoordinates(coordinates);
      setAddLocationDialogOpen(true);
    }
  };

  const filteredLocations = searchQuery.trim()
    ? mapLocations.filter(loc => {
        const query = searchQuery.toLowerCase();
        return (
          loc.name.toLowerCase().includes(query) ||
          loc.description?.toLowerCase().includes(query) ||
          loc.type.toLowerCase().includes(query)
        );
      })
    : mapLocations;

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
            {searchQuery && filteredLocations.length > 0 && (
              <div className="bg-background/95 backdrop-blur-sm rounded-lg border shadow-lg p-3 text-sm">
                <p className="text-muted-foreground font-medium">
                  Found {filteredLocations.length} location{filteredLocations.length !== 1 ? 's' : ''}
                </p>
                <div className="mt-2 space-y-1 max-h-40 overflow-y-auto">
                  {filteredLocations.slice(0, 5).map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => handleLocationClick(loc)}
                      className="w-full text-left p-2 rounded hover:bg-muted/50 transition-colors"
                    >
                      <p className="font-medium text-sm">{loc.name}</p>
                      <p className="text-xs text-muted-foreground">{loc.description}</p>
                    </button>
                  ))}
                  {filteredLocations.length > 5 && (
                    <p className="text-xs text-muted-foreground text-center pt-1">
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
            adminMode={user?.isAdmin || false}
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

      {user?.isAdmin && (
        <AddLocationDialog
          open={addLocationDialogOpen}
          onOpenChange={setAddLocationDialogOpen}
          coordinates={clickedCoordinates}
        />
      )}
    </div>
  );
}