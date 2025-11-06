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
} from "lucide-react";

interface DirectionStep {
  instruction: string;
  distance: string;
  icon: string;
}

interface DirectionsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  destination: {
    name: string;
    type?: string;
  } | null;
}

export function DirectionsPanel({
  open,
  onOpenChange,
  destination,
}: DirectionsPanelProps) {
  if (!destination) return null;

  const mockSteps: DirectionStep[] = [
    {
      instruction: "Head south on Campus Road",
      distance: "50m",
      icon: "straight",
    },
    {
      instruction: "Turn right at the fountain",
      distance: "30m",
      icon: "right",
    },
    {
      instruction: `Arrive at ${destination.name}`,
      distance: "10m",
      icon: "arrive",
    },
  ];

  const totalDistance = "90m";
  const estimatedTime = "2 min";

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="h-[85vh] sm:h-auto"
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
            Follow these steps to reach your destination
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-4">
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
              <Button size="lg" data-testid="button-start-navigation">
                <Navigation className="h-4 w-4 mr-2" />
                Start
              </Button>
            </div>
          </Card>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold text-sm">Route Steps</h3>
            </div>

            <div className="space-y-3">
              {mockSteps.map((step, index) => (
                <Card
                  key={index}
                  className="p-4 hover-elevate transition-shadow"
                  data-testid={`step-${index}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      {step.icon === "straight" && (
                        <TrendingUp className="h-5 w-5 text-foreground" />
                      )}
                      {step.icon === "right" && (
                        <ArrowRight className="h-5 w-5 text-foreground" />
                      )}
                      {step.icon === "arrive" && (
                        <MapPin className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium" data-testid={`step-instruction-${index}`}>
                        {step.instruction}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {step.distance}
                        </Badge>
                        {index < mockSteps.length - 1 && (
                          <span className="text-xs text-muted-foreground">
                            Step {index + 1}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Starting from your current location
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
