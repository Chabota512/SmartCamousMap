import { Button } from "@/components/ui/button";
import { Locate, Plus, Minus, Layers } from "lucide-react";

interface MapControlsProps {
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onLocate?: () => void;
  onLayerSwitch?: () => void;
}

export function MapControls({ onZoomIn, onZoomOut, onLocate, onLayerSwitch }: MapControlsProps) {
  const handleZoomIn = () => {
    console.log('Zoom in');
    onZoomIn?.();
  };

  const handleZoomOut = () => {
    console.log('Zoom out');
    onZoomOut?.();
  };

  const handleLocate = () => {
    console.log('Locate user');
    onLocate?.();
  };

  const handleLayerSwitch = () => {
    console.log('Switch layer');
    onLayerSwitch?.();
  };

  return (
    <div className="absolute top-24 right-4 z-[1000] flex flex-col gap-2 sm:top-20">
      {onLayerSwitch && (
        <Button
          size="icon"
          variant="secondary"
          className="rounded-full shadow-lg bg-background hover:bg-background/90 active:scale-95 transition-transform"
          onClick={handleLayerSwitch}
          data-testid="button-layer-switch"
        >
          <Layers className="h-5 w-5" />
        </Button>
      )}
      
      <div className="flex flex-col gap-1 bg-background rounded-full shadow-lg p-1">
        <Button
          size="icon"
          variant="ghost"
          className="rounded-full h-10 w-10 hover:bg-muted active:scale-95 transition-transform"
          onClick={handleZoomIn}
          data-testid="button-zoom-in"
        >
          <Plus className="h-5 w-5" />
        </Button>
        <div className="h-px bg-border mx-2" />
        <Button
          size="icon"
          variant="ghost"
          className="rounded-full h-10 w-10 hover:bg-muted active:scale-95 transition-transform"
          onClick={handleZoomOut}
          data-testid="button-zoom-out"
        >
          <Minus className="h-5 w-5" />
        </Button>
      </div>
      
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full shadow-lg bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95 transition-transform"
        onClick={handleLocate}
        data-testid="button-locate"
      >
        <Locate className="h-5 w-5" />
      </Button>
    </div>
  );
}
