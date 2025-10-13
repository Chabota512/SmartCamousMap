import { Button } from "@/components/ui/button";
import { Locate, Plus, Minus, Layers } from "lucide-react";

interface MapControlsProps {
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onLocate?: () => void;
  onLayerSwitch?: () => void;
}

export function MapControls({ onZoomIn, onZoomOut, onLocate, onLayerSwitch }: MapControlsProps) {
  return (
    <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
      {onLayerSwitch && (
        <Button
          size="icon"
          variant="secondary"
          className="rounded-full shadow-lg bg-background"
          onClick={onLayerSwitch}
          data-testid="button-layer-switch"
        >
          <Layers className="h-5 w-5" />
        </Button>
      )}
      
      <div className="flex flex-col gap-1 bg-background rounded-full shadow-lg p-1">
        <Button
          size="icon"
          variant="ghost"
          className="rounded-full h-9 w-9"
          onClick={onZoomIn}
          data-testid="button-zoom-in"
        >
          <Plus className="h-5 w-5" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="rounded-full h-9 w-9"
          onClick={onZoomOut}
          data-testid="button-zoom-out"
        >
          <Minus className="h-5 w-5" />
        </Button>
      </div>
      
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full shadow-lg bg-primary text-primary-foreground hover:bg-primary/90"
        onClick={onLocate}
        data-testid="button-locate"
      >
        <Locate className="h-5 w-5" />
      </Button>
    </div>
  );
}
