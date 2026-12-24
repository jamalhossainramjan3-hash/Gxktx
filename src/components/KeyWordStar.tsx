import React from 'react';
import { Star } from 'lucide-react';

interface KeyWordStarProps {
  variant?: 'compact' | 'full';
}

export const KeyWordStar: React.FC<KeyWordStarProps> = ({ variant = 'compact' }) => {
  if (variant === 'full') {
    return (
      <span
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 border border-amber-300/80 dark:border-amber-700/70 text-[11px] font-bold tracking-wide text-amber-700 dark:text-amber-300 uppercase"
        title="High-value word: appeared in 3+ exams or 2+ core vocabulary lists"
      >
        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0" />
        <span>Key Word</span>
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-800/70 text-[10px] font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wide shrink-0"
      title="Key Word (high-frequency exam word)"
    >
      <Star className="w-3 h-3 fill-amber-400 text-amber-500 shrink-0" />
      <span>Key</span>
    </span>
  );
};
