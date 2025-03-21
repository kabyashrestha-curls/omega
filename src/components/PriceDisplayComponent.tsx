import React from 'react';

interface PriceDisplayComponentProps {
  totalCost: number;
  discount: number;
}

const PriceDisplayComponent: React.FC<PriceDisplayComponentProps> = ({ totalCost, discount }) => {
  return (
    <div className="mb-4">
      {discount > 0 && (
        <p className="text-sm text-green-500">
          Total Discount Applied for the Group: NPR {discount.toFixed(2)}
        </p>
      )}
      <span className="text-xl font-semibold text-blue-600">
        Total Price: NPR {totalCost.toFixed(2)}
      </span>
    </div>
  );
};

export default PriceDisplayComponent;
