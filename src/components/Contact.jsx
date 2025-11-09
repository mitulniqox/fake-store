import React from "react";

const Contact = () => {
  return (
    <section className="md:py-[120px] py-[40px] xxl:px-20 lg:px-10 md:px-6 px-4 bg-bg-black">
      <div className="max-w-[1440px] w-full mx-auto xl:space-y-30 lg:space-y-20 md:space-y-10 space-y-8">
        <div className="flex flex-col justify-center items-center gap-8 mx-auto max-w-[750px]">
          <div className="text-center">
            <h2 className="text-3xl text-bg-beage font-bold mb-8">Join our newsletter and get 20% off</h2>
            <p className="text-bg-beage">
              Shop now, pay later. You'll only pay for the items you keep. Your
              payment will automatically be deducted from your card after 30 days,
              no additional charge
            </p>
          </div>
          <form
            className="w-[min(100%,400px)] flex gap-4 justify-between p-2 border-3 border-bg-yellow rounded-md"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="Enter Email"
              className="text-lg flex-1 text-bg-beage focus:outline-none"
            />
            <button
              type="submit"
              className="text-lg bg-bg-yellow text-bg-black font-medium rounded-md px-4 py-2 transition-colors hover:text-bg-beage hover:bg-transparent border-1 hover:border-bg-beage"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
