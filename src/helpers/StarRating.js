import React from "react";

const StarRating = ({ rating = 5, max = 5 }) => {
  return (
    <div className="flex items-center gap-1">
      {[...Array(max)].map((_, index) => (
        <span
          key={index}
          className={
            index < rating ? "text-yellow-400 text-sm" : "text-gray-300 text-sm"
          }
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default StarRating;
