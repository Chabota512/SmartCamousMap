import { motion } from "framer-motion";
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
import { useState, useEffect, useRef } from "react";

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
    geometry?: any;
    steps: Array<{
      instruction: string;
      distance: number;
      maneuver: {
        type: string;
        modifier?: string;
      };
    }>;
  };
  onNavigatingChange?: (isNavigating: boolean) => void;
  userLocation?: [number, number];
  walkingSpeed?: number; // meters per second
}

export function DirectionsPanel({
  open,
  onOpenChange,
  destination,
  routeData,
  onNavigatingChange,
  userLocation,
  walkingSpeed,
}: DirectionsPanelProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);
  const cumulativeDistanceRef = useRef<number>(0);
  const previousLocationRef = useRef<[number, number] | undefined>();

  useEffect(() => {
    if (open && routeData?.steps && routeData.steps.length > 0 && !isMuted) {
      const firstStep = routeData.steps[0].instruction;
      speak(firstStep);
    }
  }, [open, routeData]);

  // Auto-advance steps based on user movement
  useEffect(() => {
    if (!isNavigating || !userLocation || !routeData?.steps) return;

    const calculateDist = (coord1: [number, number], coord2: [number, number]) => {
      const [lat1, lon1] = coord1;
      const [lat2, lon2] = coord2;
      const R = 6371000;
      const φ1 = (lat1 * Math.PI) / 180;
      const φ2 = (lat2 * Math.PI) / 180;
      const Δφ = ((lat2 - lat1) * Math.PI) / 180;
      const Δλ = ((lon2 - lon1) * Math.PI) / 180;
      const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };

    if (previousLocationRef.current) {
      const distanceMoved = calculateDist(previousLocationRef.current, userLocation);
      cumulativeDistanceRef.current += distanceMoved;
    }
    previousLocationRef.current = userLocation;

    // Auto-advance if user has covered enough distance for current step
    if (routeData.steps[currentStepIndex] && cumulativeDistanceRef.current >= routeData.steps[currentStepIndex].distance * 0.8) {
      if (currentStepIndex < routeData.steps.length - 1) {
        const nextIndex = currentStepIndex + 1;
        setCurrentStepIndex(nextIndex);
        cumulativeDistanceRef.current = 0;
        speak(routeData.steps[nextIndex].instruction);
      }
    }
  }, [isNavigating, userLocation, routeData, currentStepIndex]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window && !isMuted) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  if (!destination) return null;

  const totalDistance = routeData ? `${(routeData.distance / 1000).toFixed(1)} km` : "90m";
  const estimatedTime = routeData ? `${Math.ceil(routeData.duration / 60)} min` : "2 min";
  const steps = routeData?.steps || [];
  
  // Calculate speed in km/h
  const speedKmh = walkingSpeed ? (walkingSpeed * 3.6).toFixed(1) : "0.0";
  
  // Calculate remaining distance from user location to end of route
  let remainingDistance = routeData?.distance || 0;
  if (userLocation && routeData) {
    const calculateDist = (coord1: [number, number], coord2: [number, number]) => {
      const [lat1, lon1] = coord1;
      const [lat2, lon2] = coord2;
      const R = 6371000;
      const φ1 = (lat1 * Math.PI) / 180;
      const φ2 = (lat2 * Math.PI) / 180;
      const Δφ = ((lat2 - lat1) * Math.PI) / 180;
      const Δλ = ((lon2 - lon1) * Math.PI) / 180;
      const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };
    remainingDistance = calculateDist(userLocation, [routeData.geometry.coordinates[routeData.geometry.coordinates.length - 1][1], routeData.geometry.coordinates[routeData.geometry.coordinates.length - 1][0]]);
  }
  
  const remainingDistanceStr = remainingDistance > 1000 ? `${(remainingDistance / 1000).toFixed(1)} km` : `${Math.round(remainingDistance)} m`;

  return (
    <motion.div 
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.1}
      initial={false}
      animate={{ 
        y: open ? 0 : 100,
        opacity: open ? 1 : 0,
        scale: open ? 1 : 0.9,
      }}
      className="fixed bottom-24 right-4 z-[1000] w-64 pointer-events-auto cursor-grab active:cursor-grabbing"
      data-testid="directions-overlay"
    >
      <Card className="p-3 bg-background/95 backdrop-blur-md border-primary/20 shadow-xl rounded-2xl overflow-hidden ring-1 ring-black/5 dark:ring-white/5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="h-8 w-8 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Navigation className={`h-4 w-4 text-primary ${isNavigating ? 'animate-pulse' : ''}`} />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold truncate leading-none">
                  {isNavigating ? remainingDistanceStr : estimatedTime}
                </h2>
                <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-tighter mt-0.5 truncate">
                  {isNavigating ? `${speedKmh} km/h • Tracking live` : `${totalDistance} • ${new Date(Date.now() + (routeData?.duration || 0) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-0.5 flex-shrink-0">
              <Button
                size="icon"
                variant="ghost"
                className="rounded-full h-7 w-7 hover:bg-primary/5"
                onClick={(e) => {
                  e.stopPropagation();
                  const newMuted = !isMuted;
                  setIsMuted(newMuted);
                  if (newMuted) window.speechSynthesis.cancel();
                }}
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-primary" />}
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenChange(false);
                  setIsNavigating(false);
                  onNavigatingChange?.(false);
                }}
                data-testid="button-close-directions"
                className="h-7 w-7 hover:bg-destructive/5 hover:text-destructive"
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="space-y-1">
            <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStepIndex + 1) / (steps.length || 1)) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="flex items-start gap-1.5 pt-0.5">
              <MapPin className="h-2.5 w-2.5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-[10px] font-semibold leading-tight text-foreground/90 line-clamp-2">
                {steps[currentStepIndex]?.instruction || "Arriving soon..."}
              </p>
            </div>
          </div>

          {!isNavigating ? (
            <Button 
              size="sm" 
              className="w-full h-8 text-[10px] font-bold shadow-sm rounded-lg active-elevate-2" 
              data-testid="button-start-navigation"
              onClick={(e) => {
                e.stopPropagation();
                if (steps.length > 0) {
                  setIsNavigating(true);
                  setCurrentStepIndex(0);
                  onNavigatingChange?.(true);
                  speak(steps[0].instruction);
                }
              }}
            >
              <Navigation className="h-2.5 w-2.5 mr-1.5 fill-current" />
              NAVIGATE
            </Button>
          ) : (
            <Button 
              size="sm" 
              variant="destructive"
              className="w-full h-8 text-[10px] font-bold rounded-lg"
              onClick={(e) => {
                e.stopPropagation();
                setIsNavigating(false);
                onNavigatingChange?.(false);
                cumulativeDistanceRef.current = 0;
                previousLocationRef.current = undefined;
                window.speechSynthesis.cancel();
              }}
            >
              STOP NAVIGATION
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

