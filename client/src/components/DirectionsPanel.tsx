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
        className="h-[85vh] sm:h-[70vh] overflow-y-auto bg-slate-50 dark:bg-slate-900"
        data-testid="sheet-directions"
      >
        <SheetHeader className="pb-4 border-b">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-left flex items-center gap-3 text-xl font-bold">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Navigation className="h-6 w-6 text-blue-600 dark:text-blue-400 fill-current" />
              </div>
              <div>
                <span className="block text-sm text-muted-foreground font-normal">Directions to</span>
                {destination.name}
              </div>
            </SheetTitle>
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="outline"
                className="rounded-full h-10 w-10"
                onClick={() => {
                  const newMuted = !isMuted;
                  setIsMuted(newMuted);
                  if (newMuted) window.speechSynthesis.cancel();
                }}
              >
                {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onOpenChange(false)}
                data-testid="button-close-directions"
                className="rounded-full"
              >
                <X className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </SheetHeader>

        <div className="mt-6 space-y-8 pb-12 max-w-2xl mx-auto">
          {/* Main Info Card - Google Maps style summary */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 flex flex-col items-center justify-center bg-white dark:bg-slate-800 border-none shadow-sm rounded-2xl">
              <Clock className="h-5 w-5 text-blue-500 mb-1" />
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {estimatedTime}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                Estimated Time
              </p>
            </Card>
            <Card className="p-4 flex flex-col items-center justify-center bg-white dark:bg-slate-800 border-none shadow-sm rounded-2xl">
              <TrendingUp className="h-5 w-5 text-emerald-500 mb-1" />
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {totalDistance}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                Total Distance
              </p>
            </Card>
          </div>

          <Button 
            size="lg" 
            className="w-full h-14 text-lg font-bold shadow-xl rounded-2xl bg-blue-600 hover:bg-blue-700 text-white" 
            data-testid="button-start-navigation"
            onClick={() => {
              if (steps.length > 0) {
                setCurrentStepIndex(0);
                speak(steps[0].instruction);
              }
            }}
          >
            <Navigation className="h-5 w-5 mr-3 fill-current" />
            START NAVIGATION
          </Button>

          <div className="space-y-4">
            <div className="flex items-center gap-2 px-1">
              <h3 className="font-bold text-slate-500 dark:text-slate-400 uppercase text-xs tracking-widest">Route Steps</h3>
            </div>

            <div className="space-y-1">
              {steps.map((step, index) => (
                <div 
                  key={index} 
                  className={`group relative flex items-start gap-6 p-6 transition-all duration-200 cursor-pointer rounded-2xl ${
                    currentStepIndex === index 
                      ? 'bg-blue-50 dark:bg-blue-900/20 ring-1 ring-blue-100 dark:ring-blue-800 shadow-sm' 
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/50'
                  }`}
                  onClick={() => {
                    setCurrentStepIndex(index);
                    speak(step.instruction);
                  }}
                  data-testid={`step-${index}`}
                >
                  <div className="flex flex-col items-center gap-2 mt-1">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center transition-colors ${
                      currentStepIndex === index 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none' 
                        : 'bg-white dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700'
                    }`}>
                      {index === 0 ? <MapPin className="h-5 w-5" /> : <ArrowRight className={`h-5 w-5 rotate-[${step.maneuver?.modifier === 'right' ? '0deg' : '-90deg'}]`} />}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="w-0.5 h-full min-h-[40px] bg-slate-200 dark:bg-slate-700 rounded-full" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 pt-2">
                    <p className={`text-lg leading-tight transition-colors ${
                      currentStepIndex === index ? 'font-bold text-slate-900 dark:text-slate-50' : 'font-medium text-slate-600 dark:text-slate-400'
                    }`} data-testid={`step-instruction-${index}`}>
                      {step.instruction}
                    </p>
                    <p className="text-sm font-semibold text-blue-500 mt-2">
                      {step.distance >= 1000 ? `${(step.distance / 1000).toFixed(1)} km` : `${step.distance.toFixed(0)} meters`}
                    </p>
                  </div>
                </div>
              ))}
              
              <div className="relative flex items-start gap-6 p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 ring-1 ring-emerald-100 dark:ring-emerald-800 shadow-sm mt-4">
                <div className="h-10 w-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-200 dark:shadow-none">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0 pt-2">
                  <p className="font-bold text-lg text-emerald-900 dark:text-emerald-50">Arrive at {destination.name}</p>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mt-1">Destination reached</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
