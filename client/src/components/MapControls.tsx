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
    <div className="flex flex-col gap-3">
      {onLayerSwitch && (
        <Button
          size="icon"
          variant="secondary"
          className="rounded-xl shadow-md bg-background/95 backdrop-blur-sm hover:bg-background active-elevate-2 transition-all border border-primary/10"
          onClick={handleLayerSwitch}
          data-testid="button-layer-switch"
        >
          <Layers className="h-4 w-4 text-primary" />
        </Button>
      )}
      
      <div className="flex flex-col bg-background/95 backdrop-blur-sm rounded-xl shadow-md border border-primary/10 overflow-hidden">
        <Button
          size="icon"
          variant="ghost"
          className="h-9 w-9 hover:bg-primary/5 active-elevate-2 transition-all rounded-none"
          onClick={handleZoomIn}
          data-testid="button-zoom-in"
        >
          <Plus className="h-4 w-4 text-primary" />
        </Button>
        <div className="h-px bg-primary/10 mx-1.5" />
        <Button
          size="icon"
          variant="ghost"
          className="h-9 w-9 hover:bg-primary/5 active-elevate-2 transition-all rounded-none"
          onClick={handleZoomOut}
          data-testid="button-zoom-out"
        >
          <Minus className="h-4 w-4 text-primary" />
        </Button>
      </div>
      
      <Button
        size="icon"
        variant="default"
        className="rounded-xl shadow-md bg-primary text-primary-foreground hover:bg-primary active-elevate-2 transition-all"
        onClick={handleLocate}
        data-testid="button-locate"
      >
        <Locate className="h-4 w-4" />
      </Button>
    </div>
  );
}
