import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Building2, Store } from 'lucide-react';
import { ReactNode, useEffect, useState, useImperativeHandle, forwardRef } from 'react';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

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
}

interface CampusMapProps {
  locations: MapLocation[];
  center: [number, number];
  zoom?: number;
  userLocation?: [number, number];
  onLocationClick?: (location: MapLocation) => void;
}

type LayerType = 'streets' | 'satellite' | 'terrain';

const TILE_LAYERS = {
  streets: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; Esri',
  },
  terrain: {
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
  },
};

function MapController({ 
  userLocation, 
  onMapReady 
}: { 
  userLocation?: [number, number];
  onMapReady: (map: L.Map) => void;
}) {
  const map = useMap();

  useEffect(() => {
    onMapReady(map);
  }, [map, onMapReady]);

  return null;
}

const createCustomIcon = (type: string, status?: string) => {
  let color = '#10b981';
  if (status === 'occupied') color = '#ef4444';
  if (status === 'unknown') color = '#9ca3af';
  if (type === 'business') color = '#a855f7';

  return L.divIcon({
    className: 'custom-icon',
    html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
};

export const CampusMap = forwardRef<CampusMapHandle, CampusMapProps>(
  ({ locations, center, zoom = 16, userLocation, onLocationClick }, ref) => {
    const [mapInstance, setMapInstance] = useState<L.Map | null>(null);
    const [currentLayer, setCurrentLayer] = useState<LayerType>('streets');

    useImperativeHandle(ref, () => ({
      zoomIn: () => {
        console.log('Zoom in called');
        if (mapInstance) {
          const currentZoom = mapInstance.getZoom();
          mapInstance.setZoom(currentZoom + 1, { animate: true });
        }
      },
      zoomOut: () => {
        console.log('Zoom out called');
        if (mapInstance) {
          const currentZoom = mapInstance.getZoom();
          mapInstance.setZoom(currentZoom - 1, { animate: true });
        }
      },
      centerOnUser: () => {
        console.log('Center on user called', userLocation);
        if (mapInstance && userLocation) {
          mapInstance.flyTo(userLocation, 18, {
            animate: true,
            duration: 1,
          });
        }
      },
      switchLayer: () => {
        console.log('Switch layer called');
        setCurrentLayer((prev) => {
          const layers: LayerType[] = ['streets', 'satellite', 'terrain'];
          const currentIndex = layers.indexOf(prev);
          const newLayer = layers[(currentIndex + 1) % layers.length];
          console.log('Switching from', prev, 'to', newLayer);
          return newLayer;
        });
      },
    }));

    const handleMapReady = (map: L.Map) => {
      console.log('Map instance ready');
      setMapInstance(map);
      
      // Enable double-click zoom like Google Maps
      map.doubleClickZoom.enable();
      
      // Add smooth zoom animation
      map.options.zoomAnimation = true;
      map.options.zoomAnimationThreshold = 4;
      
      // Enable inertia (momentum scrolling)
      map.options.inertia = true;
      map.options.inertiaDeceleration = 3000;
      map.options.inertiaMaxSpeed = 1500;
    };

    return (
      <div className="relative w-full h-full">
        <MapContainer
          center={center}
          zoom={zoom}
          className="w-full h-full"
          zoomControl={false}
          scrollWheelZoom={true}
          doubleClickZoom={true}
          touchZoom={true}
          dragging={true}
          tap={true}
          tapTolerance={15}
          zoomSnap={0.5}
          zoomDelta={0.5}
          wheelPxPerZoomLevel={60}
        >
          <MapController userLocation={userLocation} onMapReady={handleMapReady} />
          
          <TileLayer
            key={currentLayer}
            attribution={TILE_LAYERS[currentLayer].attribution}
            url={TILE_LAYERS[currentLayer].url}
            maxZoom={20}
            minZoom={10}
          />
          
          {userLocation && (
            <Circle
              center={userLocation}
              radius={20}
              pathOptions={{
                color: '#3b82f6',
                fillColor: '#3b82f6',
                fillOpacity: 0.3,
              }}
            />
          )}

          {locations.map((location) => (
            <Marker
              key={location.id}
              position={location.coordinates}
              icon={createCustomIcon(location.type, location.status)}
              eventHandlers={{
                click: () => onLocationClick?.(location),
              }}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-semibold text-sm">{location.name}</h3>
                  {location.description && (
                    <p className="text-xs text-muted-foreground mt-1">{location.description}</p>
                  )}
                  {location.status && (
                    <span className={`text-xs px-2 py-1 rounded-full inline-block mt-2 ${
                      location.status === 'free' ? 'bg-primary/10 text-primary' :
                      location.status === 'occupied' ? 'bg-destructive/10 text-destructive' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {location.status === 'free' ? 'Free' : location.status === 'occupied' ? 'In Use' : 'Unknown'}
                    </span>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    );
  }
);
