import { Link } from "react-router-dom";
import heroImg from "../assets/hero_img.png";

const Hero = () => {
  return (
    <>
      <section className="max-w-[1440px] w-full mx-auto xl:space-y-30 lg:space-y-20 md:space-y-10 space-y-8 pt-20 px-4 lg:px-0">
        <div className="flex items-center flex-col md:flex-row justify-between gap-4">
          <div className="flex flex-col items-center md:items-start gap-3">
            <h1 className="text-4xl md:text-5xl text-center md:text-left lg:text-5xl md:leading-none leading-10 uppercase mb-3 font-bold">
              <span className="text-bg-yellow">Everything</span> <br />
              you need for perfect style
            </h1>
            <Link
              to="/products"
              className="w-[180px] text-center px-4 py-3 font-semibold bg-bg-black text-white rounded-md hover:bg-bg-yellow hover:text-bg-black transition-colors"
            >
              Shop Now
            </Link>
          </div>
          <div className="">
            <img src={heroImg} alt="hero - img" className="w-full max-w-[700px]" />
          </div>
        </div>
      </section>

    </>
  );
};

export default Hero;
