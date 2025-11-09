import React from "react";
import { Link } from "react-router-dom";

const EmptyCart = () => {
  return (
    <main>
      <section className="mt-24 min-h-[calc(100vh-11rem)] grid place-items-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">
            Your cart is <span className="text-red-500">empty</span>
          </h2>
          <Link 
            to="/products"
            className="px-4 py-2 bg-bg-black text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Shop now
          </Link>
        </div>
      </section>
    </main>
  );
};
export default EmptyCart;
