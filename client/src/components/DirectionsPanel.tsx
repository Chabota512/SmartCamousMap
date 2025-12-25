import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
    <div 
      className={`fixed bottom-24 left-4 right-4 z-[1000] transition-all duration-500 ease-in-out transform ${
        open ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95 pointer-events-none'
      }`}
      data-testid="directions-overlay"
    >
      <Card className="p-4 bg-background/95 backdrop-blur-md border-primary/20 shadow-2xl rounded-3xl overflow-hidden ring-1 ring-black/5 dark:ring-white/5">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Navigation className="h-5 w-5 text-primary animate-pulse" />
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight leading-none">
                  {estimatedTime}
                </h2>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter mt-1">
                  {totalDistance} • Arriving {new Date(Date.now() + (routeData?.duration || 0) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                size="icon"
                variant="ghost"
                className="rounded-full h-8 w-8 hover:bg-primary/5"
                onClick={() => {
                  const newMuted = !isMuted;
                  setIsMuted(newMuted);
                  if (newMuted) window.speechSynthesis.cancel();
                }}
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-primary" />}
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onOpenChange(false)}
                data-testid="button-close-directions"
                className="h-8 w-8 hover:bg-destructive/5 hover:text-destructive"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-700 ease-in-out"
                style={{ width: `${((currentStepIndex + 1) / (steps.length || 1)) * 100}%` }}
              />
            </div>
            <div className="flex items-start gap-2 pt-1">
              <MapPin className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-xs font-semibold leading-tight text-foreground/90 line-clamp-2">
                {steps[currentStepIndex]?.instruction || "Arriving soon..."}
              </p>
            </div>
          </div>

          <Button 
            size="sm" 
            className="w-full h-10 text-xs font-bold shadow-md rounded-xl active-elevate-2 transition-all" 
            data-testid="button-start-navigation"
            onClick={() => {
              if (steps.length > 0) {
                setCurrentStepIndex(0);
                speak(steps[0].instruction);
              }
            }}
          >
            <Navigation className="h-3 w-3 mr-2 fill-current" />
            START NAVIGATING
          </Button>
        </div>
      </Card>
    </div>
  );
}
