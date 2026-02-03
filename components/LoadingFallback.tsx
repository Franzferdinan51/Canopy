import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingFallback: React.FC = () => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gray-50 dark:bg-gray-950">
      <div className="flex flex-col items-center gap-4">
        <Loader2 size={48} className="animate-spin text-canopy-600 dark:text-canopy-400" />
        <p className="text-gray-500 dark:text-gray-400 font-medium animate-pulse">Loading Canopy...</p>
      </div>
    </div>
  );
};

export default LoadingFallback;
