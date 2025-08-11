import React from 'react';

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      {/* Logo Icon */}
      <div className="relative w-12 h-12">
        {/* Outer ring with golden gradient */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-primary-light p-0.5">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
            {/* Inner geometric pattern */}
            <div className="w-8 h-8 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-lg rotate-45 opacity-80" />
              <div className="absolute inset-1 bg-gradient-to-tl from-primary-light to-secondary rounded-sm rotate-45" />
              <div className="absolute inset-2 bg-white rounded-sm rotate-45" />
              <div className="absolute inset-3 bg-gradient-to-br from-primary to-secondary rounded-sm rotate-45" />
            </div>
          </div>
        </div>
        
        {/* Subtle glow effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 blur-md animate-pulse-slow" />
      </div>

      {/* Logo Text */}
      <div className="text-3xl font-bold">
        <span className="text-primary">sync2</span>
        <span className="text-secondary">AI</span>
      </div>
    </div>
  );
}