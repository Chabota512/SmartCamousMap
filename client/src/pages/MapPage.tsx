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

  // Set default map center and request user location
  useEffect(() => {
    // Try to load last saved map center from localStorage
    const savedCenter = localStorage.getItem('mapCenter');
    let center: [number, number];
    
    if (savedCenter) {
      try {
        center = JSON.parse(savedCenter);
      } catch {
        // Fallback to default if localStorage data is corrupted
        center = [-1.9441, 30.0619];
      }
    } else {
      // Default to Kigali, Rwanda (or change to your campus location)
      center = [-1.9441, 30.0619];
    }
    
    setMapCenter(center);

    // Request user's geolocation automatically (triggers browser permission prompt)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLoc: [number, number] = [
            position.coords.latitude,
            position.coords.longitude,
          ];
          setUserLocation(userLoc);
          setIsGettingLocation(false);
        },
        () => {
          // Error getting location - just proceed without it
          setIsGettingLocation(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0, // Get fresh location every time
        }
      );
    } else {
      setIsGettingLocation(false);
    }
  }, []);

  // When user location is obtained, fly the map to it
  useEffect(() => {
    if (userLocation && mapRef.current) {
      mapRef.current.centerOnUser();
    }
  }, [userLocation]);

  // Save map center to localStorage whenever it changes
  useEffect(() => {
    if (mapCenter) {
      localStorage.setItem('mapCenter', JSON.stringify(mapCenter));
    }
  }, [mapCenter]);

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
              <div className="bg-background/95 backdrop-blur-sm rounded-lg border shadow-lg overflow-hidden">
                <div className="bg-muted/50 px-4 py-3 border-b flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <p className="text-muted-foreground font-medium text-sm">
                    {filteredLocations.length} location{filteredLocations.length !== 1 ? 's' : ''} found
                  </p>
                </div>
                <div className="space-y-1 max-h-56 overflow-y-auto p-2">
                  {filteredLocations.slice(0, 5).map((loc) => {
                    const getTypeBadgeColor = (type: string) => {
                      switch (type) {
                        case 'building':
                          return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
                        case 'room':
                          return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300';
                        case 'business':
                          return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
                        default:
                          return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
                      }
                    };

                    const getStatusBadgeColor = (status?: string) => {
                      switch (status) {
                        case 'free':
                          return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300';
                        case 'occupied':
                          return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
                        case 'unknown':
                          return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
                        default:
                          return '';
                      }
                    };

                    return (
                      <button
                        key={loc.id}
                        onClick={() => handleLocationClick(loc)}
                        className="w-full text-left p-3 rounded-md hover:bg-muted/80 active:bg-muted/60 transition-colors border border-transparent hover:border-border/50"
                        data-testid={`result-location-${loc.id}`}
                      >
                        <div className="flex items-start gap-3">
                          {/* Icon Container */}
                          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-0.5 ${getTypeBadgeColor(loc.type)}`}>
                            {getLocationIcon(loc.type)}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <p className="font-semibold text-sm leading-tight truncate">{loc.name}</p>
                            </div>

                            {/* Description */}
                            {loc.description && (
                              <p className="text-xs text-muted-foreground truncate mb-2">{loc.description}</p>
                            )}

                            {/* Badges Row */}
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="outline" className={`text-xs font-medium ${getTypeBadgeColor(loc.type)} border-0`}>
                                {getLocationTypeLabel(loc.type)}
                              </Badge>
                              {loc.status && (
                                <Badge variant="outline" className={`text-xs font-medium ${getStatusBadgeColor(loc.status)} border-0`}>
                                  {loc.status === 'free' ? '✓ Free' : loc.status === 'occupied' ? '● In Use' : 'Unknown'}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                  {filteredLocations.length > 5 && (
                    <div className="px-3 py-2 text-center">
                      <p className="text-xs text-muted-foreground">
                        +{filteredLocations.length - 5} more location{filteredLocations.length - 5 !== 1 ? 's' : ''}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
            {searchQuery && filteredLocations.length === 0 && (
              <div className="bg-background/95 backdrop-blur-sm rounded-lg border shadow-lg p-4 text-center">
                <MapPin className="w-5 h-5 text-muted-foreground mx-auto mb-2 opacity-50" />
                <p className="text-sm text-muted-foreground">No locations found matching "{searchQuery}"</p>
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
        onNavigate={() => {
          if (selectedLocation && mapRef.current) {
            mapRef.current.getDirections(
              userLocation || mapCenter || [0, 0],
              selectedLocation.coordinates
            );
            setSheetOpen(false);
          }
        }}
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