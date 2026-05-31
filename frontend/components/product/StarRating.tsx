"use client";

import { Star, StarHalf } from "lucide-react";
import { getStarRating } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
}

const sizeMap = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export default function StarRating({
  rating,
  reviewCount,
  size = "sm",
  showCount = true,
}: StarRatingProps) {
  const stars = getStarRating(rating);
  const iconSize = sizeMap[size];

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {stars.map((type, i) => {
          if (type === "full") {
            return (
              <Star
                key={i}
                className={`${iconSize} fill-amber-400 text-amber-400`}
              />
            );
          }
          if (type === "half") {
            return (
              <StarHalf
                key={i}
                className={`${iconSize} fill-amber-400 text-amber-400`}
              />
            );
          }
          return (
            <Star
              key={i}
              className={`${iconSize} text-muted-foreground/30`}
            />
          );
        })}
      </div>
      <span className="text-sm font-medium text-amber-400">{rating.toFixed(1)}</span>
      {showCount && reviewCount !== undefined && (
        <span className="text-xs text-muted-foreground">({reviewCount})</span>
      )}
    </div>
  );
}
