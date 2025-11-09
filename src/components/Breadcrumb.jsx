import React from "react";
import { Link } from "react-router-dom";
import { truncate } from "../utils/helpers";

const Breadcrumb = ({ title, products }) => {
  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 lg:px-0">
      <div className="h-20 py-5 w-full flex items-center gap-4">
        <Link to="/" className="text-lg text-bg-black hover:text-bg-yellow transition-colors">
          Home /
        </Link>
        {products && (
          <Link to="/products" className="text-lg text-bg-black hover:text-bg-yellow transition-colors">
            products /
          </Link>
        )}
        <span className="text-lg text-bg-black">{truncate(title, 20)}</span>
      </div>
    </div>
  );
};

export default Breadcrumb;
