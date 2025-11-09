import React from "react";
import { useFilterContext } from "../contexts/filter_context";
import { Icons } from ".";

const Sort = () => {
  const {
    filtered_products: products,
    grid_view,
    setGridView,
    setListView,
    updateSort,
    sort,
  } = useFilterContext();

  return (
    <div className="flex items-center mb-8 sm:gap-4">
      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={setGridView}
          className={`mr-1 p-1 md:p-2 flex items-center justify-center ${grid_view ? "border-2 border-light-black rounded" : ""
            }`}
        >
          <Icons.BsFillGridFillStyled />
        </button>
        <button
          type="button"
          onClick={setListView}
          className={`mr-1 p-1 md:p-2 flex items-center justify-center ${!grid_view ? "border-2 border-light-black rounded" : ""
            }`}
        >
          <Icons.BsListStyled />
        </button>
      </div>
      <p className="text-sm">
        <span className="inline-block min-w-[2rem] text-center text-bg-black">
          {products.length}
        </span>{" "}
        items found
      </p>
      <div className="hidden lg:block h-[0.3rem] w-[30%] xl:w-[40%] bg-bg-yellow mx-auto" />
      <form className="ml-auto">
        <label htmlFor="sort" className="text-bg-black mr-1 text-lg">
          sort by:
        </label>
        <select
          name="sort"
          id="sort"
          value={sort}
          onChange={updateSort}
          className="border border-bg-black rounded-md px-4 py-2 text-lg focus:outline-none"
        >
          <option value="price-lowest">price (lowest)</option>
          <option value="price-highest">price (highest)</option>
          <option value="name-a">name (a-z)</option>
          <option value="name-z">name (z-a)</option>
        </select>
      </form>
    </div>
  );
};

export default Sort;
