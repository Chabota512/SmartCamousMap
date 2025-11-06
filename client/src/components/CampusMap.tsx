
import { useEffect, useRef, useImperativeHandle, forwardRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import { MapPin, Building2, Store } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import type { InsertLocation } from '@shared/schema';

// Get token from environment variable
const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

if (!MAPBOX_TOKEN) {
  console.error('VITE_MAPBOX_TOKEN is not set in environment variables');
}

mapboxgl.accessToken = MAPBOX_TOKEN || '';

export interface MapLocation {
  id: string;
  name: string;
  type: 'building' | 'room' | 'business';
  coordinates: [number, number];
  status?: 'free' | 'occupied' | 'unknown';
  description?: string;
  details?: string;
}

export interface CampusMapHandle {
  zoomIn: () => void;
  zoomOut: () => void;
  centerOnUser: () => void;
  switchLayer: () => void;
  getDirections: (from: [number, number], to: [number, number]) => void;
  addLocationByClick: (callback: (coordinates: [number, number]) => void) => void;
}

interface CampusMapProps {
  locations: MapLocation[];
  center: [number, number];
  zoom?: number;
  userLocation?: [number, number];
  onLocationClick?: (location: MapLocation) => void;
  adminMode?: boolean;
  onMapClick?: (coordinates: [number, number]) => void;
}

type MapStyle = 'streets' | 'satellite' | 'outdoors';

const MAP_STYLES: Record<MapStyle, string> = {
  streets: 'mapbox://styles/mapbox/streets-v12',
  satellite: 'mapbox://styles/mapbox/satellite-streets-v12',
  outdoors: 'mapbox://styles/mapbox/outdoors-v12',
};

export const CampusMap = forwardRef<CampusMapHandle, CampusMapProps>(
  ({ locations, center, zoom = 16, userLocation, onLocationClick, adminMode = false, onMapClick }, ref) => {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<mapboxgl.Map | null>(null);
    const userMarker = useRef<mapboxgl.Marker | null>(null);
    const [currentStyle, setCurrentStyle] = useState<MapStyle>('streets');
    const markersRef = useRef<mapboxgl.Marker[]>([]);
    const directionsLayerId = 'directions-route';
    const clickCallbackRef = useRef<((coordinates: [number, number]) => void) | null>(null);
    const { toast } = useToast();

    // Mutation for updating location coordinates when marker is dragged
    const updateLocationMutation = useMutation({
      mutationFn: async ({ 
        id, 
        data 
      }: { 
        id: string; 
        data: Partial<InsertLocation>;
      }) => {
        return await apiRequest('PATCH', `/api/locations/${id}`, data);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['/api/locations'] });
        toast({
          title: 'Success',
          description: 'Location updated successfully',
        });
      },
      onError: (error: any, variables: any) => {
        console.error('Error updating location:', error);
        
        // Rollback marker to original position on error
        const { marker, originalCoords } = variables;
        if (marker && originalCoords) {
          marker.setLngLat(originalCoords);
        }
        
        toast({
          title: 'Error',
          description: error.message || 'Failed to update location',
          variant: 'destructive',
        });
      },
    });

    // Initialize map
    useEffect(() => {
      if (!mapContainer.current || map.current) return;

      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: MAP_STYLES[currentStyle],
        center: [center[1], center[0]], // Mapbox uses [lng, lat]
        zoom: zoom,
        attributionControl: true,
        maxZoom: 22, // Allow very close zoom for precise pinning
        minZoom: 2,
        antialias: true, // Smoother rendering
        fadeDuration: 300, // Smooth transitions
      });

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

      // Add geocoder (search) - only if token is valid
      if (MAPBOX_TOKEN && MAPBOX_TOKEN.startsWith('pk.')) {
        const geocoder = new MapboxGeocoder({
          accessToken: mapboxgl.accessToken,
          mapboxgl: mapboxgl,
          placeholder: 'Search locations near you...',
          proximity: {
            longitude: center[1],
            latitude: center[0],
          },
          marker: false, // Don't add default marker
          flyTo: {
            speed: 1.5,
            curve: 1.5,
            easing: (t: number) => t,
          },
        });
        
        map.current.addControl(geocoder, 'top-left');
      }

      // Add geolocate control for automatic location tracking
      const geolocate = new mapboxgl.GeolocateControl({
        positionOptions: {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        },
        trackUserLocation: true,
        showUserHeading: true,
        showAccuracyCircle: true,
        fitBoundsOptions: {
          maxZoom: 18,
        },
      });

      map.current.addControl(geolocate, 'top-right');
      
      // Store geolocate control reference for manual triggering
      (map.current as any)._geolocateControl = geolocate;
      
      // Add event listeners for geolocate
      geolocate.on('geolocate', (e) => {
        console.log('User location acquired:', e.coords.latitude, e.coords.longitude);
      });

      geolocate.on('error', (e) => {
        console.error('Geolocate error:', e);
        toast({
          title: 'Location Permission Required',
          description: 'Please enable location access to use this feature.',
          variant: 'destructive',
        });
      });

      // Don't auto-trigger location on load - wait for user action

      // Handle map clicks for admin mode
      map.current.on('click', (e) => {
        const coordinates: [number, number] = [e.lngLat.lat, e.lngLat.lng];
        
        if (clickCallbackRef.current) {
          clickCallbackRef.current(coordinates);
          clickCallbackRef.current = null;
        } else if (onMapClick) {
          onMapClick(coordinates);
        }
      });

      return () => {
        map.current?.remove();
        map.current = null;
      };
    }, []);

    // Update map style
    useEffect(() => {
      if (map.current) {
        map.current.setStyle(MAP_STYLES[currentStyle]);
      }
    }, [currentStyle]);

    // Update user location
    useEffect(() => {
      if (!map.current || !userLocation) return;

      if (userMarker.current) {
        userMarker.current.setLngLat([userLocation[1], userLocation[0]]);
      } else {
        const el = document.createElement('div');
        el.className = 'user-location-marker';
        el.style.width = '20px';
        el.style.height = '20px';
        el.style.borderRadius = '50%';
        el.style.backgroundColor = '#3b82f6';
        el.style.border = '3px solid white';
        el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';

        userMarker.current = new mapboxgl.Marker({ element: el })
          .setLngLat([userLocation[1], userLocation[0]])
          .addTo(map.current);
      }
    }, [userLocation]);

    // Update location markers
    useEffect(() => {
      if (!map.current) return;

      // Remove existing markers
      markersRef.current.forEach(marker => marker.remove());
      markersRef.current = [];

      // Add new markers
      locations.forEach(location => {
        const el = document.createElement('div');
        el.className = 'location-marker';
        
        let color = '#10b981'; // free
        if (location.status === 'occupied') color = '#ef4444';
        if (location.status === 'unknown') color = '#9ca3af';
        if (location.type === 'business') color = '#a855f7';

        el.style.width = '32px';
        el.style.height = '32px';
        el.style.borderRadius = '50%';
        el.style.backgroundColor = color;
        el.style.border = '3px solid white';
        el.style.boxShadow = '0 3px 8px rgba(0,0,0,0.35)';
        el.style.cursor = adminMode ? 'move' : 'pointer';
        el.style.display = 'flex';
        el.style.alignItems = 'center';
        el.style.justifyContent = 'center';
        el.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease';

        // Add hover effect
        el.addEventListener('mouseenter', () => {
          el.style.transform = 'scale(1.15)';
          el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.45)';
        });
        el.addEventListener('mouseleave', () => {
          el.style.transform = 'scale(1)';
          el.style.boxShadow = '0 3px 8px rgba(0,0,0,0.35)';
        });

        const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`
          <div style="padding: 8px;">
            <h3 style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">${location.name}</h3>
            ${location.description ? `<p style="font-size: 12px; color: #666; margin-bottom: 8px;">${location.description}</p>` : ''}
            ${location.status ? `
              <span style="font-size: 11px; padding: 4px 8px; border-radius: 12px; background-color: ${
                location.status === 'free' ? '#dcfce7' : location.status === 'occupied' ? '#fee2e2' : '#f3f4f6'
              }; color: ${
                location.status === 'free' ? '#166534' : location.status === 'occupied' ? '#991b1b' : '#4b5563'
              };">
                ${location.status === 'free' ? 'Free' : location.status === 'occupied' ? 'In Use' : 'Unknown'}
              </span>
            ` : ''}
          </div>
        `);

        const marker = new mapboxgl.Marker({ 
          element: el,
          draggable: adminMode // Enable dragging in admin mode
        })
          .setLngLat([location.coordinates[1], location.coordinates[0]])
          .setPopup(popup)
          .addTo(map.current!);

        // Store location ID with marker for drag updates
        (marker as any)._locationId = location.id;
        (marker as any)._originalCoords = null;

        // Store original coordinates when drag starts
        marker.on('dragstart', () => {
          const lngLat = marker.getLngLat();
          (marker as any)._originalCoords = [lngLat.lng, lngLat.lat];
        });

        // Update location when drag ends
        marker.on('dragend', () => {
          if (adminMode) {
            const lngLat = marker.getLngLat();
            const locationId = (marker as any)._locationId;
            const originalCoords = (marker as any)._originalCoords;
            
            // Update location in database via API with proper typing
            updateLocationMutation.mutate({
              id: locationId,
              data: {
                latitude: lngLat.lat.toString(),
                longitude: lngLat.lng.toString(),
              }
            } as any, {
              onError: () => {
                // Rollback marker to original position on error
                if (originalCoords) {
                  marker.setLngLat(originalCoords);
                }
              }
            });
          }
        });

        el.addEventListener('click', () => {
          if (onLocationClick) {
            onLocationClick(location);
          }
        });

        markersRef.current.push(marker);
      });
    }, [locations, onLocationClick, adminMode]);

    // Expose methods via ref
    useImperativeHandle(ref, () => ({
      zoomIn: () => {
        if (map.current) {
          map.current.zoomIn();
        }
      },
      zoomOut: () => {
        if (map.current) {
          map.current.zoomOut();
        }
      },
      centerOnUser: () => {
        if (map.current) {
          // Always request fresh location permission and position
          const geolocate = (map.current as any)._geolocateControl;
          if (geolocate) {
            // Trigger the geolocate control which will request permission
            geolocate.trigger();
          } else if (navigator.geolocation) {
            // Fallback to manual geolocation request
            navigator.geolocation.getCurrentPosition(
              (position) => {
                map.current?.flyTo({
                  center: [position.coords.longitude, position.coords.latitude],
                  zoom: 18,
                  essential: true,
                });
                toast({
                  title: 'Location Found',
                  description: 'Centered on your current location',
                });
              },
              (error) => {
                console.error('Error getting location:', error);
                let message = 'Unable to access your location';
                
                if (error.code === error.PERMISSION_DENIED) {
                  message = 'Location permission denied. Please enable location access in your browser settings.';
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                  message = 'Location information unavailable. Please check your device settings.';
                } else if (error.code === error.TIMEOUT) {
                  message = 'Location request timed out. Please try again.';
                }
                
                toast({
                  title: 'Location Error',
                  description: message,
                  variant: 'destructive',
                });
              },
              {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
              }
            );
          }
        }
      },
      switchLayer: () => {
        const styles: MapStyle[] = ['streets', 'satellite', 'outdoors'];
        const currentIndex = styles.indexOf(currentStyle);
        const newStyle = styles[(currentIndex + 1) % styles.length];
        setCurrentStyle(newStyle);
      },
      getDirections: async (from: [number, number], to: [number, number]) => {
        if (!map.current) return;

        // Request location permission first for real-time tracking
        return new Promise((resolve, reject) => {
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              async (position) => {
                // Use actual current location as starting point
                const actualFrom: [number, number] = [
                  position.coords.latitude,
                  position.coords.longitude
                ];
                
                toast({
                  title: 'Getting Directions',
                  description: 'Calculating route from your current location...',
                });

                try {
                  const response = await fetch(
                    `https://api.mapbox.com/directions/v5/mapbox/walking/${actualFrom[1]},${actualFrom[0]};${to[1]},${to[0]}?geometries=geojson&access_token=${mapboxgl.accessToken}`
                  );
                  const data = await response.json();

          if (data.routes && data.routes.length > 0) {
                    const route = data.routes[0].geometry;

                    // Remove existing route if any
                    if (map.current!.getLayer(`${directionsLayerId}-outline`)) {
                      map.current!.removeLayer(`${directionsLayerId}-outline`);
                    }
                    if (map.current!.getLayer(directionsLayerId)) {
                      map.current!.removeLayer(directionsLayerId);
                    }
                    if (map.current!.getSource(directionsLayerId)) {
                      map.current!.removeSource(directionsLayerId);
                    }

                    // Add new route
                    map.current!.addSource(directionsLayerId, {
                      type: 'geojson',
                      data: {
                        type: 'Feature',
                        properties: {},
                        geometry: route,
                      },
                    });

                    map.current!.addLayer({
                      id: directionsLayerId,
                      type: 'line',
                      source: directionsLayerId,
                      layout: {
                        'line-join': 'round',
                        'line-cap': 'round',
                      },
                      paint: {
                        'line-color': '#3b82f6',
                        'line-width': 5,
                        'line-opacity': 0.8,
                      },
                    });

                    // Add a subtle outline for better visibility
                    map.current!.addLayer({
                      id: `${directionsLayerId}-outline`,
                      type: 'line',
                      source: directionsLayerId,
                      layout: {
                        'line-join': 'round',
                        'line-cap': 'round',
                      },
                      paint: {
                        'line-color': '#ffffff',
                        'line-width': 7,
                        'line-opacity': 0.4,
                      },
                    }, directionsLayerId);

                    // Fit bounds to show entire route
                    const bounds = new mapboxgl.LngLatBounds();
                    route.coordinates.forEach((coord: number[]) => {
                      bounds.extend(coord as [number, number]);
                    });
                    map.current!.fitBounds(bounds, { padding: 50 });
                    
                    toast({
                      title: 'Route Ready',
                      description: 'Directions calculated successfully',
                    });
                    
                    resolve(data);
                  }
                } catch (error) {
                  console.error('Error fetching directions:', error);
                  toast({
                    title: 'Directions Error',
                    description: 'Unable to calculate route. Please try again.',
                    variant: 'destructive',
                  });
                  reject(error);
                }
              },
              (error) => {
                console.error('Location error for directions:', error);
                let message = 'Location access required for directions';
                
                if (error.code === error.PERMISSION_DENIED) {
                  message = 'Please enable location access to get directions from your current location.';
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                  message = 'Unable to determine your location. Please check your device settings.';
                } else if (error.code === error.TIMEOUT) {
                  message = 'Location request timed out. Please try again.';
                }
                
                toast({
                  title: 'Location Permission Required',
                  description: message,
                  variant: 'destructive',
                });
                reject(error);
              },
              {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
              }
            );
          } else {
            toast({
              title: 'Location Not Supported',
              description: 'Your browser does not support geolocation.',
              variant: 'destructive',
            });
            reject(new Error('Geolocation not supported'));
          }
        });
      },
      addLocationByClick: (callback: (coordinates: [number, number]) => void) => {
        clickCallbackRef.current = callback;
      },
    }));

    return (
      <div ref={mapContainer} className="w-full h-full" />
    );
  }
);

CampusMap.displayName = 'CampusMap';
