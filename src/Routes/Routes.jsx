import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router";
import Root from "../components/Root/Root";
import Apps from "../Pages/Apps/Apps";
import Home from "../Pages/Home/Home";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Installations from "../Pages/Installations/Installations";
import AppDetails from "../Pages/AppDetails/AppDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,

    children: [
      {
        index: true,
        loader: ()=> fetch('/TrendingApps.json'),
        Component: Home
      },
      {
        path: "apps",
        loader: ()=> fetch('/AllApps.json'),
        Component: Apps
      },
      { 
        path: "installations",
        loader:()=> fetch('/AllApps.json'),
        Component: Installations 
      },
      {
        path: "apps/:appID",
        // loader: () => fetch(`Allapps.json`),
        Component: AppDetails,
      }
    ],
  },
]);
