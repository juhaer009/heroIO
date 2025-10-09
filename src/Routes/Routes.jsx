import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router";
import Root from "../components/Root/Root";
import Apps from "../Pages/Apps/Apps";
import Home from "../Pages/Home/Home";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Installations from "../Pages/Installations/Installations";

const trendindAppsPromise = fetch("TrendingApps.json").then((res) =>
  res.json()
);
const allAppsPromise = fetch("AllApps.json").then((res) => res.json());

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,

    children: [
      {
        index: true,
        // loader: ()=> fetch('TrendingApps.json'),
        // Component: Home
        element: (
          <Suspense
            fallback={<span className="loading loading-bars loading-xl"></span>}
          >
            <Home trendindAppsPromise={trendindAppsPromise}></Home>
          </Suspense>
        ),
      },
      {
        path: "apps",
        // loader: ()=> fetch('AllApps.json'),
        // Component: Apps
        element: (
          <Suspense
            fallback={<span className="loading loading-bars loading-xl"></span>}
          >
            <Apps allAppsPromise={allAppsPromise}></Apps>
          </Suspense>
        ),
      },
      { path: "installations", Component: Installations },
    ],
  },
]);
