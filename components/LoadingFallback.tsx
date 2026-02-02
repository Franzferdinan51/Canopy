import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingFallback: React.FC = () => (
  <div className="flex items-center justify-center h-full w-full min-h-[50vh] text-canopy-600 dark:text-canopy-400">
    <div className="flex flex-col items-center gap-4">
      <Loader2 className="w-12 h-12 animate-spin" />
      <p className="text-sm font-medium animate-pulse">Loading Canopy...</p>
    </div>
  </div>
);
