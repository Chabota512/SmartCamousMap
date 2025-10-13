import { LocationDetailSheet } from '../LocationDetailSheet';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { MapLocation } from '../CampusMap';

export default function LocationDetailSheetExample() {
  const [open, setOpen] = useState(false);
  
  const mockLocation: MapLocation = {
    id: '1',
    name: 'Lab B-302',
    type: 'room',
    coordinates: [-1.9355377, 30.0618715],
    status: 'free',
    description: 'Computer Lab with 40 workstations',
    details: 'Equipped with latest software and high-speed internet'
  };

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>View Location Details</Button>
      <LocationDetailSheet
        open={open}
        onOpenChange={setOpen}
        location={mockLocation}
        onNavigate={() => console.log('Navigate')}
        onRate={() => console.log('Rate room')}
      />
    </div>
  );
}
