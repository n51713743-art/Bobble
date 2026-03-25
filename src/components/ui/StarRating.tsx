import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../utils/cn';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRate?: (rating: number) => void;
  showCount?: boolean;
  count?: number;
}

const sizeMap = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
};

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  size = 'md',
  interactive = false,
  onRate,
  showCount = false,
  count = 0,
}) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const display = hovered ?? rating;

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: maxRating }).map((_, i) => {
          const starValue = i + 1;
          const filled = starValue <= Math.floor(display);
          const partial = !filled && starValue === Math.ceil(display) && display % 1 > 0;

          return (
            <button
              key={i}
              type="button"
              disabled={!interactive}
              className={cn(
                'transition-transform duration-100',
                interactive && 'hover:scale-110 cursor-pointer',
                !interactive && 'cursor-default'
              )}
              onClick={() => interactive && onRate?.(starValue)}
              onMouseEnter={() => interactive && setHovered(starValue)}
              onMouseLeave={() => interactive && setHovered(null)}
            >
              <Star
                className={cn(
                  sizeMap[size],
                  'transition-colors duration-100',
                  filled || (interactive && hovered !== null && starValue <= hovered)
                    ? 'fill-amber-400 text-amber-400'
                    : partial
                    ? 'fill-amber-400/50 text-amber-400'
                    : 'fill-transparent text-slate-600'
                )}
              />
            </button>
          );
        })}
      </div>
      {(showCount || rating > 0) && (
        <span className="text-sm text-slate-400">
          {rating.toFixed(1)}
          {showCount && count > 0 && <span className="ml-1">({count})</span>}
        </span>
      )}
    </div>
  );
};
