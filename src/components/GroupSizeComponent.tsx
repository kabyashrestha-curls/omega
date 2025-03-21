import React from 'react';

interface GroupSizeComponentProps {
  groupSize: number;
  setGroupSize: (size: number) => void;
  maxGroupSize: number;
}

const GroupSizeComponent: React.FC<GroupSizeComponentProps> = ({ groupSize, setGroupSize, maxGroupSize }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-bold mb-2" htmlFor="groupSize">
        Group Size (Max {maxGroupSize})
      </label>
      <input
        type="number"
        id="groupSize"
        value={groupSize}
        min={1}
        max={maxGroupSize}
        onChange={(e) => setGroupSize(Number(e.target.value))}
        className="w-full px-3 py-2 border rounded"
      />
    </div>
  );
};

export default GroupSizeComponent;
