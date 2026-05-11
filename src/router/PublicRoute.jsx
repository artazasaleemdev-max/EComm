import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useStore from '../store/useStore';


const PublicRoute = () => {
  const loginUser = useStore((state) => state.loginUser);
  // if user login but user trying to access auth pages so this route redirect to products
  return loginUser ? <Navigate to="/products" replace /> : <Outlet />;
};

export default PublicRoute;
