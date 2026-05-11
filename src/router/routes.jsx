import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import Login from "../page/Login";
import Signup from "../page/Signup";
import Products from "../page/Products";
import Cart from "../page/Cart";
import PublicRoute from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
import Header from "../layout/Header";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/products" replace />,
  },
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
    ],
  },
  {
    element: (
      <Header>
        <Outlet />
      </Header>
    ),
    children: [
      {
        path: "/products",
        element: <Products />,
      },
      {
        element: <PrivateRoute />,
        children: [
          {
            path: "/cart",
            element: <Cart />,
          },
        ],
      },
    ],
  },
]);

export default router;
