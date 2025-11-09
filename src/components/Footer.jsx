import React from "react";

const Footer = () => {
  return (
    <footer className="bg-bg-yellow py-4 flex items-center justify-center">
      <p className="text-center text-bg-black font-medium">
        &copy;{new Date().getFullYear()} by
        <a href="#" className="text-bg-black text-lg ml-1 hover:text-bg-beage uppercase font-bold">
          Fake Store
        </a>
        , All rights reserved
      </p>
    </footer>
  );
};

export default Footer;
