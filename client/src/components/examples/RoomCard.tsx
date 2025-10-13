import { RoomCard } from '../RoomCard';

export default function RoomCardExample() {
  return (
    <div className="p-4 space-y-4">
      <RoomCard
        roomNumber="B-302"
        building="Engineering Block"
        status="free"
        ratings={{ quietness: 9, groupFriendly: 7, lighting: 8 }}
        distance="120m away"
        onNavigate={() => console.log('Navigate to B-302')}
      />
      <RoomCard
        roomNumber="A-105"
        building="Science Complex"
        status="occupied"
        ratings={{ quietness: 6, groupFriendly: 9, lighting: 7 }}
        distance="250m away"
        onNavigate={() => console.log('Navigate to A-105')}
      />
    </div>
  );
}
