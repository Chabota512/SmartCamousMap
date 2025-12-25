import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Navigation,
  MapPin,
  ArrowRight,
  Clock,
  TrendingUp,
  X,
  ChevronRight,
  Circle,
} from "lucide-react";

interface DirectionsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  destination: {
    name: string;
    type?: string;
  } | null;
  routeData?: {
    distance: number;
    duration: number;
    steps: Array<{
      instruction: string;
      distance: number;
      maneuver: {
        type: string;
        modifier?: string;
      };
    }>;
  };
}

export function DirectionsPanel({
  open,
  onOpenChange,
  destination,
  routeData,
}: DirectionsPanelProps) {
  if (!destination) return null;

  const totalDistance = routeData ? `${(routeData.distance / 1000).toFixed(1)} km` : "90m";
  const estimatedTime = routeData ? `${Math.ceil(routeData.duration / 60)} min` : "2 min";
  const steps = routeData?.steps || [];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="h-[85vh] sm:h-[70vh] overflow-y-auto"
        data-testid="sheet-directions"
      >
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle className="text-left flex items-center gap-2">
              <Navigation className="h-5 w-5 text-primary" />
              Directions to {destination.name}
            </SheetTitle>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              data-testid="button-close-directions"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <SheetDescription className="text-left">
            Real-time walking directions to your destination
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6 pb-8">
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold" data-testid="text-estimated-time">
                    {estimatedTime}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {totalDistance} walk
                  </p>
                </div>
              </div>
              <Button size="lg" className="px-8 shadow-md" data-testid="button-start-navigation">
                <Navigation className="h-4 w-4 mr-2" />
                Start
              </Button>
            </div>
          </Card>

          <div className="space-y-4">
            <div className="flex items-center gap-2 px-1">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Turn-by-turn Navigation</h3>
            </div>

            <div className="relative pl-4 space-y-6 before:absolute before:left-[21px] before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
              {steps.map((step, index) => (
                <div key={index} className="relative flex items-start gap-4" data-testid={`step-${index}`}>
                  <div className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-background border-2 border-primary z-10 flex items-center justify-center">
                    {index === 0 && <Circle className="h-1.5 w-1.5 fill-primary text-primary" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm leading-snug" data-testid={`step-instruction-${index}`}>
                      {step.instruction}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {(step.distance).toFixed(0)} meters
                    </p>
                  </div>
                </div>
              ))}
              
              <div className="relative flex items-start gap-4">
                <div className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-primary border-2 border-primary z-10" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm">Arrive at {destination.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
