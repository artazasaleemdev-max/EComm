import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useStore from '../store/useStore';

function PrivateRoute() {
  const loginUser = useStore((state) => state.loginUser);
  // if user not login but he try to access private route so this route redirect to login page.
  return loginUser && loginUser.token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
