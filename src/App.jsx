import { BrowserRouter, Routes, Route } from "react-router-dom";

import themeStore from "./store/themeStore";

import Login from "./pages/login";
import Register from "./pages/register";
import Layout from "./layout/outlet";
import Home from "./pages/home";
import Groups from "./pages/groups";
import GroupDetails from "./pages/groupDetails";
import Expenses from "./pages/expenses";
import ProtectedRoute from "./components/protectedRoute";
import PublicRoute from "./components/publicRoute";
import NotFound from "./pages/notFound";

const App = () => {
  const theme = themeStore((state) => state.theme);
  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route element={<Layout />}>
              <Route path="/groups" element={<Groups />} />
              <Route path="/groups/:id" element={<GroupDetails />} />
              <Route path="/expenses" element={<Expenses />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
