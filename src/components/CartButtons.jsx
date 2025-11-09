import React from "react";
import { NavLink } from "react-router-dom";
import { Icons } from ".";
import { useProductsContext } from "../contexts/products_context";
import { useCartContext } from "../contexts/cart_context";

const CartButtons = () => {
  const { closeSidebar } = useProductsContext();
  const { total_items } = useCartContext();

  return (
    <div className="flex items-center">
      <NavLink
        to="/cart"
        onClick={closeSidebar}
        className={({ isActive }) =>
          `flex text-lg md:text-base text-bg-beage mr-12 border-b-[3px] ${isActive ? "border-bg-yellow" : "border-transparent"
          }`
        }
      >
        Cart
        <div className="relative ml-1.5">
          <Icons.FaShoppingCartStyled className="text-bg-beage" />
          <span className="absolute -top-3 -right-4 h-[22px] w-[22px] p-0.5 bg-bg-yellow rounded-full text-bg-black text-sm flex items-center justify-center">
            {total_items}
          </span>
        </div>
      </NavLink>
    </div>
  );
};

export default CartButtons;
