import { CampusMap, MapLocation } from '../CampusMap';

const mockLocations: MapLocation[] = [
  {
    id: '1',
    name: 'Engineering Building',
    type: 'building',
    coordinates: [-1.9355377, 30.0618715],
    description: 'Main engineering complex'
  },
  {
    id: '2',
    name: 'Lab B-302',
    type: 'room',
    coordinates: [-1.9365377, 30.0628715],
    status: 'free',
    description: 'Computer Lab'
  },
  {
    id: '3',
    name: 'Campus Cafe',
    type: 'business',
    coordinates: [-1.9345377, 30.0608715],
    description: 'Coffee & Snacks'
  }
];

export default function CampusMapExample() {
  return (
    <div className="h-96 w-full">
      <CampusMap
        locations={mockLocations}
        center={[-1.9355377, 30.0618715]}
        userLocation={[-1.9355377, 30.0618715]}
      />
    </div>
  );
}
