import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useProductsContext } from "../contexts/products_context";
import {
  Breadcrumb,
  Error,
  Loading,
  Stars,
  AddToCart,
} from "../components";

const SingleProductPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();


  const {
    single_product: product,
    single_product_loading: loading,
    single_product_error: error,
    fetchSingleProduct,
  } = useProductsContext();

  const { title, price, image, category, description, rating } = product;

  useEffect(() => {
    fetchSingleProduct(id);
  }, [id]);

  useEffect(() => {
    if (error) {
      setTimeout(() => {
        navigate("/");
      }, 3000);
    }
  }, [error]);

  if (loading) {
    return (
      <div className="mt-24 min-h-[calc(100vh-11rem)]">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-24 min-h-[calc(100vh-11rem)]">
        <Error />
      </div>
    );
  }

  return (
    <main>
      <Breadcrumb title={title} products />
      <section className="min-h-[100svh] flex items-center justify-center ">
        <article className="p-6 grid justify-items-center gap-8 lg:grid-cols-3">
          <div>
            <img src={image} alt={title} className="max-w-[20rem] object-contain" />
          </div>
          <div className="grid gap-4 lg:col-span-2">
            <Link
              to="/products"
              className="w-[160px] h-[50px] text-center px-4 py-3 font-semibold bg-transparent border border-bg-black text-bg-black rounded-md hover:bg-bg-yellow hover:text-bg-black transition-colors"
            >
              back to products
            </Link>
            <h2 className="text-3xl font-bold">{title}</h2>
            <Stars stars={rating} />
            <p className="text-bg-black font-bold">
              Price : <span className="text-bg-black">${price}</span>
            </p>
            <p className="text-bg-black font-bold">
              Category : <span className="text-light-black">{category}</span>
            </p>
            <p className="text-bg-black">{description}</p>
            <AddToCart product={product} />
          </div>
        </article>
      </section>
    </main>
  );
};

export default SingleProductPage;
