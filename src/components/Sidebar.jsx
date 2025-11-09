import { Link, NavLink } from "react-router-dom";
import { links } from "../utils/constants";
import { CartButtons, Icons } from ".";
import { useProductsContext } from "../contexts/products_context";
import Logo from "./logo";


const Sidebar = () => {
  const { closeSidebar, isSidebarOpen } = useProductsContext();

  return (
    <div className="md:hidden">
      <aside
        className={`fixed top-0 left-0 w-full h-full bg-bg-beage transition-transform duration-300 ${isSidebarOpen ? "translate-x-0 z-50" : "-translate-x-full -z-10"
          }`}
      >
        <div className="h-20 flex gap-4 items-center justify-between bg-bg-black px-4 shadow-lg">
          <Link to="/" onClick={closeSidebar}>
            <Logo />
          </Link>
          <CartButtons />
          <button type="button" onClick={closeSidebar} className="text-white hover:text-gray-200">
            <Icons.FaTimesStyled />
          </button>
        </div>
        <nav className="mb-16">
          <ul>
            {links.map(({ id, url, text }) => (
              <li key={id}>
                <NavLink
                  className={({ isActive }) =>
                    `block p-4 text-xl hover:pl-6 transition-all ${isActive ? "text-bg-yellow" : "text-bg-black"
                    }`
                  }
                  to={url}
                  onClick={closeSidebar}
                >
                  {text}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
};

export default Sidebar;
