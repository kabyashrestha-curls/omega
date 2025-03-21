// pages/coming-soon.tsx

import { FC } from 'react';

const ComingSoon: FC = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-blue-600">Coming Soon</h1>
        <p className="mt-4 text-xl text-gray-700">
          We're working hard on something amazing. Stay tuned!
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Feel free to check back later or contact us for more info.
        </p>
      </div>
    </div>
  );
};

export default ComingSoon;
