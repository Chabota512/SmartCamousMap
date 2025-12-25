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
  Volume2,
  VolumeX,
} from "lucide-react";
import { useState, useEffect } from "react";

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
  const [isMuted, setIsMuted] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    if (open && routeData?.steps && routeData.steps.length > 0 && !isMuted) {
      const firstStep = routeData.steps[0].instruction;
      speak(firstStep);
    }
  }, [open, routeData]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window && !isMuted) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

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
        <SheetHeader className="pb-4 border-b">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-left flex items-center gap-2">
              <Navigation className="h-5 w-5 text-primary" />
              Directions to {destination.name}
            </SheetTitle>
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                className="rounded-full h-8 w-8"
                onClick={() => {
                  const newMuted = !isMuted;
                  setIsMuted(newMuted);
                  if (newMuted) window.speechSynthesis.cancel();
                }}
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onOpenChange(false)}
                data-testid="button-close-directions"
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </SheetHeader>

        <div className="mt-6 space-y-6 pb-8">
          <Card className="p-6 bg-primary/5 border-primary/20 rounded-3xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Navigation className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                      {estimatedTime}
                    </h2>
                    <p className="text-sm text-muted-foreground font-medium">
                      {totalDistance} • Walking
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-primary uppercase tracking-wider">Arrival</p>
                  <p className="text-xl font-bold">
                    {new Date(Date.now() + (routeData?.duration || 0) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">
                  <span>Progress</span>
                  <span>{currentStepIndex + 1} / {steps.length} steps</span>
                </div>
                <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-500 ease-out"
                    style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
                  />
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20 rounded-2xl active-elevate-2" 
                data-testid="button-start-navigation"
                onClick={() => {
                  if (steps.length > 0) {
                    setCurrentStepIndex(0);
                    speak(steps[0].instruction);
                  }
                }}
              >
                <Navigation className="h-5 w-5 mr-3 fill-current" />
                START NAVIGATING
              </Button>
            </div>
          </Card>

          <Card className="p-5 border-dashed border-2 bg-transparent">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="h-5 w-5 text-emerald-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Next Maneuver</p>
                <p className="text-lg font-bold leading-tight mt-1">
                  {steps[currentStepIndex]?.instruction || "Calculating..."}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}
