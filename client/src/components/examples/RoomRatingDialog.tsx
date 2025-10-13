import { RoomRatingDialog } from '../RoomRatingDialog';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function RoomRatingDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Rating Dialog</Button>
      <RoomRatingDialog
        open={open}
        onOpenChange={setOpen}
        roomNumber="B-302"
        building="Engineering Block"
        onSubmit={(ratings) => console.log('Submitted ratings:', ratings)}
      />
    </div>
  );
}
