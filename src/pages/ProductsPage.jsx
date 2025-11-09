import React from "react";
import { Breadcrumb, Filters, Products, Sort } from "../components";

const ProductsPage = () => {
  return (
    <main>
      <Breadcrumb title="products" />

      <div className="max-w-[1440px] w-full mx-auto xl:space-y-30 lg:space-y-20 md:space-y-10 space-y-8">
        <section className="p-4 min-h-[calc(100vh-(6rem+5rem+5rem))] lg:grid lg:grid-cols-[220px_1fr] lg:gap-x-8 lg:gap-y-12">
          <Filters />
          <div>
            <Sort />
            <Products />
          </div>
        </section>
      </div>
    </main>
  );
};

export default ProductsPage;
