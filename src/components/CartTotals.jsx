import React from "react";
import { useCartContext } from "../contexts/cart_context";
import { Link } from "react-router-dom";

const CartTotals = () => {
  const { total_items, total_price, checkout } = useCartContext();
  return (
    <article className="border-2 border-light-black flex flex-col space-y-4 rounded-md p-4 mb-6 lg:self-start w-full">
      <div className="flex justify-between">
        <p className="text-xl font-semibold m-0">
          Total Items :
        </p>
        <span className="inline-block text-center w-48 text-bg-black font-bold text-2xl">{total_items}</span>
      </div>
      <div className="flex justify-between">
        <p className="text-xl font-semibold m-0">
          Total Price :
        </p>
        <span className="inline-block text-center w-48 text-bg-black font-bold text-2xl">${total_price.toFixed(2)}</span>
      </div>
      <hr className="border-b-2 border-bg-grey my-6" />
      <Link
        to="/checkout"
        className="w-full text-center px-4 py-3 font-semibold bg-bg-black text-white rounded-md hover:bg-bg-yellow hover:text-bg-black transition-colors"
        onClick={checkout}
      >
        Checkout
      </Link>
    </article>
  );
};

export default CartTotals;
