import React from "react";
import { useProductsContext } from "../contexts/products_context";
import { GridProducts, Loading, Error } from ".";

const PopularProducts = () => {
  const {
    popular_products: products,
    products_loading: loading,
    products_error: error,
  } = useProductsContext();

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error />;
  }

  return (
    <section className="max-w-[1440px] w-full mx-auto xl:space-y-30 lg:space-y-20 md:space-y-10 space-y-8 py-12 px-4 lg:px-0">
      <h2 className="text-3xl text-light-black font-bold mb-12">Most popular products</h2>
      <GridProducts products={products.slice(0, 3)} />
    </section>
  );
};

export default PopularProducts;
