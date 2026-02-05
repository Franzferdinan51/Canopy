import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingFallback: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-10 text-gray-500 dark:text-gray-400">
      <Loader2 className="h-10 w-10 animate-spin mb-4 text-canopy-600 dark:text-canopy-400" />
      <p className="text-sm font-medium animate-pulse">Loading view...</p>
    </div>
  );
};
