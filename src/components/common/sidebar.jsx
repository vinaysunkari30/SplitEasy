import { NavLink } from "react-router-dom";
import { LuHouse } from "react-icons/lu";
import { MdGroups, MdReceiptLong } from "react-icons/md";

const menuItems = [
  { name: "Home", path: "/", icon: <LuHouse /> },
  { name: "Groups", path: "/groups", icon: <MdGroups /> },
  { name: "Expenses", path: "/expenses", icon: <MdReceiptLong /> },
];

const Sidebar = () => {
  return (
    <aside className="fixed z-10 sm:w-45 md:w-50 lg:w-56 pt-20 bg-cyan-900 dark:bg-slate-800 h-screen hidden sm:block">
      <nav className="space-y-3 flex flex-col justify-center items-center md:gap-1 mt-2 md:mt-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex w-[80%] md:w-[75%] items-center gap-3 rounded-xl px-3 py-1 transition-colors duration-200
              ${
                isActive
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "text-white hover:bg-cyan-700 hover:text-white dark:hover:bg-slate-800 dark:hover:text-white"
              }`
            }
          >
            <span className="rounded-xl p-2 text-xl text-white md:text-2xl">
              {item.icon}
            </span>
            <span className="font-syne text-base font-medium lg:text-lg tracking-wide">
              {item.name}
            </span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
