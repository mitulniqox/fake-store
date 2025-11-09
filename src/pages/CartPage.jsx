import React from "react";
import { Link } from "react-router-dom";
import {
  Breadcrumb,
  CartItem,
  CartTotals,
  EmptyCart,
} from "../components";
import { useCartContext } from "../contexts/cart_context";

const CartPage = () => {
  const { cart, clearCart } = useCartContext();

  if (cart.length < 1) {
    return <EmptyCart />;
  }

  return (
    <main>
      <Breadcrumb title="Cart" />
      <section className="max-w-[1440px] w-full mx-auto px-4 lg:px-0">
        <div className="min-h-[calc(100vh-(13.8rem))] grid gap-8 place-items-start lg:grid-cols-3">
          <div className="grid gap-4 lg:col-span-2 w-full">
            {cart.map((item) => (
              <CartItem key={item.id} {...item} />
            ))}
            <div className="flex gap-4 items-center justify-between mb-4">
              <Link
                to="/products"
                className="w-[160px] text-center px-4 py-3 font-semibold bg-bg-black text-white rounded-md hover:bg-bg-yellow hover:text-bg-black transition-colors"
              >
                Buy more
              </Link>
              <button
                className="w-[160px] text-center px-4 py-3 font-semibold bg-transparent border border-bg-black text-bg-black rounded-md hover:bg-bg-yellow hover:text-bg-black transition-colors"
                onClick={clearCart}
              >
                Clear cart
              </button>
            </div>
          </div>
          <CartTotals />
        </div>
      </section>
    </main >
  );
};
export default CartPage;
