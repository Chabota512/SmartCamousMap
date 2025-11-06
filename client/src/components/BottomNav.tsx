import { Map, DoorOpen, Store, CalendarDays, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: 'dashboard', icon: Map, label: 'Dashboard' },
  { id: 'rooms', icon: DoorOpen, label: 'Rooms' },
  { id: 'businesses', icon: Store, label: 'Businesses' },
  { id: 'events', icon: CalendarDays, label: 'Events' },
  { id: 'profile', icon: User, label: 'Profile' },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex items-center justify-around h-12 px-1">
        {navItems.map(({ id, icon: Icon, label }) => (
          <Button
            key={id}
            variant="ghost"
            size="sm"
            onClick={() => onTabChange(id)}
            className={`flex flex-col items-center gap-0.5 flex-1 h-auto py-1 min-h-[44px] ${
              activeTab === id ? 'text-primary' : 'text-muted-foreground'
            }`}
            data-testid={`button-nav-${id}`}
          >
            <Icon className={`h-4 w-4 ${activeTab === id ? 'fill-primary' : ''}`} />
            <span className="text-[11px]">{label}</span>
          </Button>
        ))}
      </div>
    </nav>
  );
}
