import { useEffect, useState } from "react";
import SingleApp from "../../components/SingleApp/SingleApp";

const Apps = () => {
  // const [appsData, setAppsData] = useState([]);
  // useEffect(() => {
  //   fetch("AllApps.json")
  //     .then((res) => res.json())
  //     .then((data) => setAppsData(data));
  // }, []);
  // const appsData = useLoaderData();
  // console.log(appsData)
  const [appsData, setAppsData] = useState([])
  useEffect(() => {
    fetch("AllApps.json")
      .then(res => res.json())
      .then(data => {
        setAppsData(data); 
      })
      .catch(err => console.error("Error fetching data:", err));
  }, []);
  return (
    <div className="bg-gray-100">
      <div>
        <div className="p-9">
          <h1 className="text-2xl font-bold text-center">
            Our All Applications
          </h1>
          <p className="text-gray-500 font-semibold text-center">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
        </div>
        <div className="flex justify-between max-w-[1600px] mx-auto p-7">
          <p className="font-bold">
            <span>{appsData.length}</span> Apps Found{" "}
          </p>
          <input
            className="border-2 border-gray-300 px-4 py-2"
            type="text"
            name="input"
            placeholder="Search for Apps"
          />
        </div>
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 py-6">
          {appsData?.map((app) => (
              <SingleApp key={app.id} app={app}></SingleApp>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Apps;
