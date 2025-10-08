import React from "react";
import SingleTrending from "../SingleTrending/SingleTrending";

const TrendingApps = ({ trendingAppsData }) => {
//   console.log(trendingAppsData)
  return (
    <div>
      <h1 className="text-center text-5xl font-bold mt-5">Trending Apps</h1>
      <p className="text-center text-gray-400 font-bold my-6">
        {" "}
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {
            trendingAppsData.map(app => <SingleTrending key={app.id} app={app}></SingleTrending> )
        }
      </div>
    </div>
  );
};

export default TrendingApps;
