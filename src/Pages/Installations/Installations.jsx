import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getStoredApp } from "../../Utility/addToDB";
import InstallCard from "../../components/installCard/installCard";

const Installations = () => {
  const [appList, setAppList] = useState([]);
  const data = useLoaderData();

  useEffect(() => {
    const storedAppData = getStoredApp();
    // console.log(storedAppData)
    const convertedStoredApp = storedAppData.map((id) => parseInt(id));
    const myInstallation = data.filter((app) =>
      convertedStoredApp.includes(app.id)
    );
    setAppList(myInstallation);
  }, []);

  const handleRemoveApp = (id) => {
    setAppList((prev) => prev.filter((app) => app.id !== id));
    const storedAppData = getStoredApp();
        const convertedStoredApp = storedAppData.map((id) => parseInt(id));
        const uninstalledApp = convertedStoredApp.filter((a) => a !== id);
        // console.log(uninstalledApp)
        const data = JSON.stringify(uninstalledApp);
        // console.log(data)
        localStorage.setItem("appList", data);
        // onUninstall(id)
  };

  return (
    <div className="bg-gray-100">
      <div className="max-w-[1600px] mx-auto p-11">
        <h1 className="text-3xl font-bold text-center">Your Installed App</h1>
        <p className="text-gray-500 text-center">
          Explore All Trending Apps on the Market developed by us
        </p>

        <div className="flex flex-col md:flex-row justify-between">
          <p className="font-bold">
            <span>{appList.length}</span> Apps found
          </p>
          <div className="dropdown dropdown-bottom dropdown-center">
            <div tabIndex={0} role="button" className="btn m-1">
              Sort By Size ⬇️
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li>
                <a>Ascending</a>
              </li>
              <li>
                <a>Descending</a>
              </li>
            </ul>
          </div>
        </div>
        <div>
          {appList.map((app) => (
            <InstallCard key={app.id} app={app} onUninstall={handleRemoveApp}></InstallCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Installations;
