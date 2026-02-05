import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingFallback: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full text-gray-500 dark:text-gray-400">
      <Loader2 size={48} className="animate-spin mb-4 text-canopy-600 dark:text-canopy-400" />
      <p className="animate-pulse font-medium">Loading Canopy...</p>
    </div>
  );
};
