import React from "react";
import { Icons } from ".";

const AmountButtons = ({ increase, decrease, amount, className = 'text-bg-black' }) => {
  return (
    <div className="w-max flex items-center gap-4">
      <button
        type="button"
        className={`p-1 inline-block transform transition-transform active:scale-90 ${amount < 2 ? "opacity-70 cursor-default" : ""
          }`}
        onClick={decrease}
      >
        <Icons.FaMinusStyled />
      </button>
      <span className={`text-center min-w-[2.6rem] text-2xl ${className}`}>
        {amount}
      </span>
      <button
        type="button"
        className="p-1 inline-block transform transition-transform active:scale-90"
        onClick={increase}
      >
        <Icons.FaPlusStyled />
      </button>
    </div>
  );
};
export default AmountButtons;
