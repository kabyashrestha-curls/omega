// ElevationSlider.tsx
import React from 'react';

interface ElevationSliderProps {
  elevationThreshold: number;
  onElevationChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const ElevationSlider: React.FC<ElevationSliderProps> = ({ elevationThreshold, onElevationChange }) => {
  return (
    <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20">
      <input
        type="range"
        min="0"
        max="3000"
        value={elevationThreshold}
        onChange={onElevationChange}
        className="w-64"
      />
      <span className="text-white">Elevation: {elevationThreshold}m</span>
    </div>
  );
};

export default ElevationSlider;
