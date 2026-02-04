import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingFallback: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 text-gray-500 dark:text-gray-400">
      <Loader2 className="w-10 h-10 animate-spin mb-4 text-canopy-600" />
      <p className="text-sm font-medium animate-pulse">Loading...</p>
    </div>
  );
};

export default LoadingFallback;
