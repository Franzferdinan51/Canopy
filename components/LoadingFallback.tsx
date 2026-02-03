import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingFallback: React.FC = () => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-canopy-600 dark:text-canopy-400" />
        <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Loading Canopy...</p>
      </div>
    </div>
  );
};
