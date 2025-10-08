import React, { Children } from "react";
import { createBrowserRouter } from "react-router";
import Root from "../components/Root/Root";
import Apps from "../Pages/Apps/Apps";
import Home from "../Pages/Home/Home";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Installations from "../Pages/Installations/Installations";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,

    children: [
      { index: true, Component: Home },
      { path: "apps", Component: Apps },
      { path: "installations", Component: Installations},
    ],
  },
]);
