import React from 'react';
import { Loader2 } from 'lucide-react';

function Loader() {
  return (
    <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md flex flex-col items-center justify-center z-9999 transition-all duration-300">
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-purple-600/20 blur-xl animate-pulse"></div>
        <Loader2 className="w-12 h-12 text-purple-500 animate-spin relative z-10" />
      </div>
      
      <p className="mt-4 text-neutral-400 font-medium tracking-widest text-sm uppercase animate-pulse">
        Loading
      </p>
    </div>
  );
}

export default Loader;