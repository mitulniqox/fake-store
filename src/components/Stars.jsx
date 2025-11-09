import React from "react";
import { BsStarFill, BsStarHalf, BsStar } from "react-icons/bs";

const Stars = ({ stars = { rate: "" } }) => {
  const { rate } = stars;

  const tempStars = Array.from({ length: 5 }, (_, index) => {
    const number = index + 0.5;
    return (
      <span key={index} className="text-xl mx-0.5 text-yellow-500">
        {rate >= index + 1 ? (
          <BsStarFill />
        ) : rate >= number ? (
          <BsStarHalf />
        ) : (
          <BsStar />
        )}
      </span>
    );
  });

  return <div className="flex">{tempStars}</div>;
};
export default Stars;
