import React from "react";
import { Star } from "lucide-react";

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center space-x-1">
      {[...Array(5)].map((_, i) => {
        return (
          <div key={i} className="relative">
            {/* Background Empty Star */}
            <Star className="h-4 w-4 text-gray-300" />
            {/* Overlay: Full or Half Star */}
            <div
              className="absolute top-0 left-0 h-full overflow-hidden"
              style={{
                width: `${Math.min(100, Math.max(0, (rating - i) * 80))}%`, // Calculate exact percentage based on rating
              }}
            >
              <Star className="h-4 w-4 text-orange-400 fill-current" />
            </div>
          </div>
        );
      })}
      <span className="ml-2 text-sm text-muted-foreground">{rating}</span>
    </div>
  );
};

export default StarRating;
