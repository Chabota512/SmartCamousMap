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
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xl font-bold" data-testid="text-estimated-time">
                    {estimatedTime}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {totalDistance} walk
                  </p>
                </div>
              </div>
              <Button 
                size="default" 
                className="shadow-sm" 
                data-testid="button-start-navigation"
                onClick={() => {
                  if (steps.length > 0) {
                    setCurrentStepIndex(0);
                    speak(steps[0].instruction);
                  }
                }}
              >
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

            <div className="space-y-2">
              {steps.map((step, index) => (
                <Card 
                  key={index} 
                  className={`p-4 transition-all duration-200 cursor-pointer hover-elevate ${
                    currentStepIndex === index 
                      ? 'bg-primary/5 border-primary/30 shadow-sm' 
                      : ''
                  }`}
                  onClick={() => {
                    setCurrentStepIndex(index);
                    speak(step.instruction);
                  }}
                  data-testid={`step-${index}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      currentStepIndex === index 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {index === 0 ? <MapPin className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm leading-snug ${
                        currentStepIndex === index ? 'font-bold' : 'font-medium'
                      }`} data-testid={`step-instruction-${index}`}>
                        {step.instruction}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {step.distance >= 1000 ? `${(step.distance / 1000).toFixed(1)} km` : `${step.distance.toFixed(0)} meters`}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
              
              <Card className="p-4 bg-emerald-500/5 border-emerald-500/20">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm">Arrive at {destination.name}</p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Destination reached</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
      </SheetContent>
    </Sheet>
  );
}
