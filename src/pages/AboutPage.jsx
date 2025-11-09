import React from "react";
import { Breadcrumb } from "../components";
import img from "../assets/about_img.jpg";

const AboutPage = () => {
  return (
    <main>
      <Breadcrumb title="About" />
      <section className="max-w-[1440px] w-full mx-auto xl:space-y-30 lg:space-y-20 md:space-y-10 space-y-8 pb-20 px-4 lg:px-0">
        <div className="min-h-[calc(100vh-(18.8rem))] grid justify-items-center items-center lg:grid-cols-3 lg:gap-8">
          <div className="max-w-[600px]">
            <h1 className="text-4xl font-bold text-bg-black mb-8">About Us</h1>
            <p className="text-bg-black">
              H&M Group is a family of brands and businesses, making it possible
              for customers around the world to express themselves through fashion
              and design, and to choose a more sustainable lifestyle. We create
              value for people and society in general by delivering our customer
              offering and by developing with a focus on sustainable and
              profitable growth.
            </p>
          </div>
          <div className="max-w-[700px] lg:col-span-2">
            <img src={img} alt="about-img" className="w-full" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
