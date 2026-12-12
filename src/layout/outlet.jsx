import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/sidebar";
import Navbar from "../components/common/navbar";

const Layout = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <Sidebar />
      <main className="w-full sm:pl-45 md:pl-50 lg:pl-56">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
