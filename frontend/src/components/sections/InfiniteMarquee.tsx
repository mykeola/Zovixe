'use client';

import React from 'react';

interface InfiniteMarqueeProps {
  onBookCallClick: () => void;
}

export const InfiniteMarquee: React.FC<InfiniteMarqueeProps> = ({ onBookCallClick }) => {
  const items = Array(8).fill("Let's work together");

  return (
    <div
      onClick={onBookCallClick}
      className="w-full bg-[#F5C518] py-8 sm:py-12 overflow-hidden cursor-pointer select-none group border-y border-black/10 transition-colors hover:bg-[#eab707]"
    >
      <div className="flex w-max animate-marquee">
        {items.map((text, idx) => (
          <div
            key={idx}
            className="flex items-center gap-6 sm:gap-10 px-4 sm:px-6 flex-shrink-0"
          >
            <span className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#0A0A0A] tracking-tight uppercase group-hover:scale-105 transition-transform duration-200">
              {text}
            </span>
            <span className="text-3xl sm:text-5xl text-[#0A0A0A] font-light">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
