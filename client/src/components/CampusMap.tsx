import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Building2, Store } from 'lucide-react';
import { ReactNode } from 'react';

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

interface CampusMapProps {
  locations: MapLocation[];
  center: [number, number];
  zoom?: number;
  userLocation?: [number, number];
  onLocationClick?: (location: MapLocation) => void;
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

export function CampusMap({ locations, center, zoom = 16, userLocation, onLocationClick }: CampusMapProps) {
  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={center}
        zoom={zoom}
        className="w-full h-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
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
