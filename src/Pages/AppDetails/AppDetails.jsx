import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import AppDetailsCard from "../../components/AppDetailsCard/AppDetailsCard";

const AppDetails = () => {
  const { appID } = useParams();
  // const apps = useLoaderData()
  // console.log(apps)
  const appIDNumber = parseInt(appID)
//   console.log(typeof(appIDNumber))
  const [appsData, setAppsData] = useState([]);
  useEffect(() => {
    fetch("/AllApps.json")
      .then((res) => res.json())
      .then((data) => {
        setAppsData(data);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);
  const targetApp= appsData.find((app) => app.id == appIDNumber);
//   console.log(appsData)
//   console.log(targetApp);
  return(
    <div className="bg-gray-100 p-8">
        {/* app details here */}
        {targetApp && <AppDetailsCard targetApp={targetApp}></AppDetailsCard>}
    </div>
  ) 
  
};

export default AppDetails;
