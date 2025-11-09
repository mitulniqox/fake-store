import React from "react";
import { Link } from "react-router-dom";

const CheckoutPage = () => {
  return (
    <section className="mt-24 min-h-[calc(100vh-9.8rem)] grid place-items-center text-center">
      <div>
        <h2 className="text-3xl font-bold mb-8">Checkout Successfully</h2>
        <Link 
          to="/products"
          className="px-4 py-2 bg-bg-black text-white rounded-md hover:bg-transparent border hover:border-bg-black hover:text-bg-black h-[50px] transition-colors"
        >
          Back to shop
        </Link>
      </div>
    </section>
  );
};
export default CheckoutPage;
