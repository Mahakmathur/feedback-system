import React, { useState } from "react";

export default function StarRating({ rating, onRatingChange }) {
  const [hover, setHover] = useState(null);

  return (
    <div>
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        return (
          <span
            key={index}
            style={{
              fontSize: "2rem",
              cursor: "pointer",
              color: starValue <= (hover || rating) ? "gold" : "gray"
            }}
            onClick={() => onRatingChange(starValue)}
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(null)}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}
