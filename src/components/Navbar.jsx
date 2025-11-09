import { NavLink, Link } from "react-router-dom";
import { links } from "../utils/constants";
import { CartButtons } from "./index";
import { Icons } from ".";
import { useProductsContext } from "../contexts/products_context";
import Logo from "./logo";


const Navbar = () => {
  const { openSidebar } = useProductsContext();
  return (
    <header className="fixed top-0 left-0 w-full h-20 flex items-center shadow-lg bg-bg-black z-50">
      <div className="max-w-[1440px] w-full mx-auto px-4 lg:px-0">
        <div className="w-full flex items-center justify-between">
          <Link to="/" className="text-white">
           
            <Logo />
          </Link>
          <nav className="hidden md:block">
            <ul className="inline-flex gap-10">
              {links.map(({ id, url, text }) => (
                <li key={id}>
                  <NavLink
                    to={url}
                    className={({ isActive }) =>
                      `inline-block text-lg py-1 border-b-2 ${isActive ? "border-bg-yellow text-bg-beage" : "border-transparent text-gray-200 hover:text-white"
                      }`
                    }
                  >
                    {text}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden md:block">
            <CartButtons />
          </div>
          <button
            type="button"
            onClick={openSidebar}
            className="md:hidden text-white hover:text-gray-200"
          >
            <Icons.FaBarsStyled />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
