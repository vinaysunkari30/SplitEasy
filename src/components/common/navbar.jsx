import { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import useAuthStore from "../../store/authStore";
import themeStore from "../../store/themeStore";

import { LuHouse, LuArrowLeftRight } from "react-icons/lu";
import { MdGroups, MdReceiptLong } from "react-icons/md";
import { IoMdMoon } from "react-icons/io";
import { IoSunny } from "react-icons/io5";
import { FiLogOut } from "react-icons/fi";

const navItems = [
  { name: "Home", path: "/", icon: <LuHouse /> },
  { name: "Groups", path: "/groups", icon: <MdGroups /> },
  { name: "Expenses", path: "/expenses", icon: <MdReceiptLong /> },
];

const Navbar = () => {
  const logout = useAuthStore((state) => state.logout);
  const theme = themeStore((state) => state.theme);
  const toggleTheme = themeStore((state) => state.toggleTheme);

  const isDark = theme === "dark";

  const [open, setOpen] = useState(false);

  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const onLogout = () => {
    themeStore.getState().setTheme("light");
    logout();
    navigate("/login");
  };

  return (
    <>
      <nav className="fixed z-50 flex justify-between items-center bg-cyan-700 dark:bg-slate-900 px-3 py-4.5 sm:px-4 md:px-5 sm:py-5 w-full">
        <div className="flex items-center gap-1.5 flex-1">
          <div className="bg-cyan-600 p-1.5 rounded-lg text-white sm:p-2 md:p-3 md:rounded-xl">
            <LuArrowLeftRight className="text-xl" />
          </div>

          <h1 className="font-syne font-semibold text-white md:text-lg lg:text-xl">
            Split Easy
          </h1>
        </div>

        <div className="flex items-center justify-end flex-1 gap-5">
          <button
            type="button"
            onClick={toggleTheme}
            className={`cursor-pointer rounded-full p-1 sm:p-1.5 md:p-2 active:scale-90 transition
              ${isDark ? "bg-amber-100/90 border border-amber-300" : "bg-sky-400/50 border border-sky-200/40"}`}
          >
            {isDark ? (
              <IoSunny className="text-amber-500" size={18} />
            ) : (
              <IoMdMoon className="text-white" size={18} />
            )}
          </button>

          <button
            onClick={onLogout}
            className="hidden sm:flex justify-center items-center gap-2 cursor-pointer rounded-lg border border-cyan-200 dark:border-slate-600 bg-cyan-50 dark:bg-slate-800 px-3 py-2 text-cyan-700 dark:text-slate-200 transition-all duration-200 hover:bg-rose-50 dark:hover:bg-rose-950 hover:border-rose-200 dark:hover:border-rose-800 hover:text-rose-600 dark:hover:text-rose-400 active:scale-95"
          >
            <span className="text-sm md:text-base font-semibold">Logout</span>
            <FiLogOut className="text-[19px]" />
          </button>

          <div
            ref={menuRef}
            className="relative flex flex-col justify-center items-end sm:hidden"
          >
            <button
              onClick={() => setOpen(!open)}
              className="w-8 h-8 relative cursor-pointer mb-1"
            >
              <span
                className={`absolute left-0 top-2 w-6 xs:w-7 h-0.5 bg-white transition-all duration-200 rounded-full
                ${open ? "rotate-133 top-4" : ""}`}
              ></span>

              <span
                className={`absolute left-0 top-4 w-6 xs:w-7 h-0.5 bg-white transition-all duration-200 rounded-full
                ${open ? "-rotate-133 top-3" : ""}`}
              ></span>

              <span
                className={`absolute left-0 top-6 w-6 xs:w-7 h-0.5 bg-white transition-all duration-200 rounded-full
                ${open ? "opacity-0" : ""}`}
              ></span>
            </button>

            <div
              className={`
                absolute -right-3 top-full mt-[18.5px] sm:hidden border-l border-b border-cyan-400 dark:border-slate-700 flex flex-col justify-start items-center gap-2 min-h-55 w-58 rounded-bl-4xl
                bg-cyan-50 dark:bg-slate-900 p-5 shadow-lg transform transition-all duration-300 ease-in-out
                ${open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"}
              `}
            >
              <div className="flex flex-col justify-center items-center gap-2 overflow-y-auto scroll w-full">
                {navItems.map((tab) => (
                  <NavLink
                    key={tab.path}
                    to={tab.path}
                    onClick={() => {
                      setOpen(false);
                    }}
                    className={({ isActive }) =>
                      `flex items-center justify-center gap-3 rounded-xl px-5 py-[11px] mb-1 font-syne
                        text-base font-bold tracking-wide transition-colors duration-200 cursor-pointer
                        ${
                          isActive
                            ? "bg-cyan-600 text-white"
                            : "text-cyan-900 hover:bg-cyan-100 hover:text-cyan-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-cyan-300"
                        }`
                    }
                  >
                    <span className="text-xl">{tab.icon}</span>
                    {tab.name}
                  </NavLink>
                ))}

                <button
                  onClick={onLogout}
                  className="sm:hidden w-full flex justify-center items-center gap-2 cursor-pointer rounded-lg px-3 py-2 border border-cyan-800 dark:border-slate-600 bg-cyan-200 dark:bg-slate-800 text-cyan-800 dark:text-slate-200 transition-all duration-200 active:scale-95"
                >
                  <span className="text-sm md:text-base font-semibold">
                    Logout
                  </span>
                  <FiLogOut className="text-[18px]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
