import React from "react";
import { Link } from "react-router-dom";
import { truncate } from "../utils/helpers";
import { AmountButtons, Icons } from ".";
import { useCartContext } from "../contexts/cart_context";

const CartItem = ({ title, price, amount, id, image }) => {
  const { toggleAmount, removeItem } = useCartContext();

  const increase = () => {
    toggleAmount(id, "inc");
  };
  const decrease = () => {
    toggleAmount(id, "dec");
  };

  return (
    <article className="flex md:items-center flex-col md:flex-row gap-4 sm:gap-8 md:gap-12 mb-2 last:mb-0 bg-grey-black lg:p-8 md:p-6 p-4 lg:rounded-[32px] md:rounded-[24px] sm:rounded-[18px] rounded-[10px] border-[1.5px] border-light-black">
      <div className="hidden md:block">
        <img src={image} alt={title} className="max-w-[8rem]" />
      </div>
      <div className="flex flex-col items-start md:justify-center gap-2 w-full">
        <Link to={`/products/${id}`} title={title} className="text-xl md:text-2xl text-bold text-bg-beage hover:text-bg-yellow">
          {truncate(title, 25)}
        </Link>
        <p className="font-semibold text-bg-beage">
          ${price} &#9747; {amount} :
          <br className="hidden md:block" />
          <span className="text-bg-beage md:font-bold md:text-2xl mt-4"> ${(price * amount).toFixed(2)}</span>
        </p>
      </div>
      <div className="flex justify-between gap-6">
        <AmountButtons className={'text-bg-beage'} amount={amount} increase={increase} decrease={decrease} />
        <button
          className={`p-2.5`}
          onClick={() => removeItem(id)}
        >
          <Icons.FaTrashStyled className="text-red-500 hover:text-red-600" />
        </button>
      </div>
    </article>
  );
};

export default CartItem;
