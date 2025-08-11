import React from 'react';

export default function LogoIcon() {
  return (
    <div className="relative w-12 h-12">
      {/* Base layer with gradient */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#78B3CE] to-[#ff05dc] rotate-45 overflow-hidden">
        {/* Animated inner layers */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-[1px] bg-white/30 animate-[spin_3s_linear_infinite]" />
          <div className="h-full w-[1px] bg-white/30 animate-[spin_3s_linear_infinite]" />
        </div>
      </div>

      {/* Geometric patterns */}
      <div className="absolute inset-[2px] rounded-lg bg-gradient-to-br from-[#78B3CE] to-[#ff05dc] rotate-45 overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-[1px]">
          {Array(4).fill(null).map((_, i) => (
            <div
              key={i}
              className="bg-black/10 backdrop-blur-sm"
              style={{
                animation: `pulse 2s ease-in-out ${i * 0.5}s infinite`
              }}
            />
          ))}
        </div>
      </div>

      {/* Center crystal */}
      <div className="absolute inset-[4px] rounded-lg bg-gradient-to-br from-white/80 to-white/20 rotate-45">
        <div className="absolute inset-[2px] rounded-sm bg-[#78B3CE] animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#ff05dc]/30" />
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array(3).fill(null).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/50 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float 3s ease-in-out ${i * 1}s infinite`
            }}
          />
        ))}
      </div>

      {/* Glowing effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#78B3CE]/20 to-[#ff05dc]/20 blur-md animate-pulse" />
    </div>
  );
}