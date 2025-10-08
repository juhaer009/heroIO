import React, { useEffect, useState } from "react";
import SingleApp from "../../components/SingleApp/SingleApp";

const Apps = () => {
  const [appsData, setAppsData] = useState([]);
  useEffect(() => {
    fetch("AllApps.json")
      .then((res) => res.json())
      .then((data) => setAppsData(data));
  }, []);
  return (
    <div className="bg-gray-100">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 py-6">
        {appsData.map((app) => (
          <SingleApp key={app.id} app={app}></SingleApp>
        ))}
      </div>
    </div>
  );
};

export default Apps;
