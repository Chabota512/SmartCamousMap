import { MapControls } from '../MapControls';

export default function MapControlsExample() {
  return (
    <div className="relative h-64 bg-muted">
      <MapControls
        onZoomIn={() => console.log('Zoom in')}
        onZoomOut={() => console.log('Zoom out')}
        onLocate={() => console.log('Locate user')}
        onLayerSwitch={() => console.log('Switch layer')}
      />
    </div>
  );
}
