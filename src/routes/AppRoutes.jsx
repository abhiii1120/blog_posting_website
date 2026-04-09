import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Create from "../pages/Create";
import Edit from "../pages/Edit";
import Login from '../pages/Login';
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import BlogList from "../components/BlogList";
import BlogDetail from "../components/BlogDetail";


const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      children: [
        { path: "create", element: <Create /> },
        { path: "edit", element: <Edit /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        { path: "dashboard", element: <Dashboard /> },
        { index: true, element: <BlogList /> },
        { path: "blog/:id", element: <BlogDetail /> },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;