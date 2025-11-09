import React from "react";
import { useFilterContext } from "../contexts/filter_context";
import { getUniqueValues } from "../utils/helpers";

const Filters = () => {
  const {
    filters: { text, category, min_price, max_price, price },
    updateFilters,
    all_products: products,
    clearFilters,
  } = useFilterContext();

  const categories = getUniqueValues(products, "category");

  if (products.length > 0) {
    return (
      <div className="mb-8">
        <div className="sticky top-28">
          <form className="grid gap-8" onSubmit={(e) => e.preventDefault()}>
            <div>
              <input
                type="text"
                name="text"
                placeholder="Search"
                className="w-[min(100%,200px)] border border-bg-black rounded-md px-4 py-2 text-lg focus:outline-none"
                value={text}
                onChange={updateFilters}
              />
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Categories</h4>
              <div className="grid justify-items-start gap-4">
                {categories.map((c, index) => (
                  <button
                    key={index}
                    type="button"
                    name="category"
                    className={`text-bg-black text-lg capitalize pr-2 transition-all hover:pl-2 border-b-3 ${category === c ? "border-bg-yellow pl-2" : "border-transparent"
                      }`}
                    onClick={updateFilters}
                    data-category={c}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Price</h4>
              <p className="text-lg text-red-500">${price}</p>
              <input
                type="range"
                name="price"
                min={min_price}
                max={max_price}
                value={price}
                onChange={updateFilters}
                className="w-full accent-bg-yellow "
              />
            </div>
          </form>
          <button
            className="w-[180px] text-center px-4 py-3 mt-6 font-semibold bg-bg-black text-white rounded-md hover:bg-bg-yellow hover:text-bg-black transition-colors"
            onClick={clearFilters}
          >
            Reset Filters
          </button>
        </div>
      </div>
    );
  }
  return <div></div>;
};

export default Filters;
