import React from 'react';

interface PorterSelectionComponentProps {
  includePorters: boolean;
  setIncludePorters: (include: boolean) => void;
  numberOfPorters: number;
  setNumberOfPorters: (num: number) => void;
}

const PorterSelectionComponent: React.FC<PorterSelectionComponentProps> = ({
  includePorters,
  setIncludePorters,
  numberOfPorters,
  setNumberOfPorters,
}) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-bold mb-2" htmlFor="includePorters">
        Include Porters (NPR 2500 per day)
      </label>
      <input
        type="checkbox"
        id="includePorters"
        checked={includePorters}
        onChange={(e) => setIncludePorters(e.target.checked)}
      />
      {includePorters && (
        <div className="mt-2">
          <label className="block text-sm font-bold mb-1" htmlFor="numberOfPorters">
            Number of Porters
          </label>
          <input
            type="number"
            id="numberOfPorters"
            value={numberOfPorters}
            min={1}
            onChange={(e) => setNumberOfPorters(Number(e.target.value))}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
      )}
    </div>
  );
};

export default PorterSelectionComponent;
