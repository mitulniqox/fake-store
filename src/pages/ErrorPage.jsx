import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <section className="mt-24 min-h-[calc(100vh-11rem)] flex flex-col items-center justify-center gap-16">
      <h2 className="text-8xl font-bold text-red-500">404</h2>
      <Link to="/" className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors">
        Back To Home
      </Link>
    </section>
  );
};

export default ErrorPage;
