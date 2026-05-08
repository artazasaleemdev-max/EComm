import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "../page/Login";
import Signup from "../page/Signup";
import Products from "../page/Products";


const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/products" replace />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/signup",
        element: <Signup />
    },
    {
        path: "/products",
        element: <Products />
    }
])


export default router