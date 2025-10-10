import React, { useEffect, useState } from "react";
import downloadIcon from "../../assets/icon-downloads.png";
import starIcon from "../../assets/icon-ratings.png";
import reviewIcon from "../../assets/icon-review.png";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { addToStoredDB, getStoredApp } from "../../Utility/addToDB";
import { toast } from "react-toastify";

const AppDetailsCard = ({ targetApp }) => {
  //   console.log(targetApp)
  const [installButtonState, setInstallButtonState] = useState(false);

  const {
    id,
    image,
    title,
    companyName,
    description,
    downloads,
    ratingAvg,
    reviews,
    size,
  } = targetApp;

  useEffect(() => {
    const storedAppData = getStoredApp();
    const convertedStoredApp = storedAppData.map((id) => parseInt(id));
    // console.log(convertedStoredApp);
    if (convertedStoredApp.includes(id)){
      setInstallButtonState(true)
    }
    else{
      setInstallButtonState(false)
    }
  }, []);

  const handleInstalled = (id) => {
    addToStoredDB(id);
    setInstallButtonState(true);
    toast(`${title} got Installed`)
  };

  const chartData = [...targetApp.ratings].reverse();
  // console.log(chartData)
  const formatYAxis = (value) => {
    return value;
  };

  const formatXAxis = (value) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(0)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}K`;
    }
    return value;
  };

  
  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex flex-col md:flex-row justify-start items-center gap-10 p-5 border-b-2 border-gray-300">
        <img className="bg-white p-6 w-80 h-80" src={image} alt="app icon" />
        <div className="">
          <div className="p-5 border-b-2 border-gray-300">
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="text-gray-400">
              Developed By{" "}
              <span className="text-purple-700">{companyName}</span>
            </p>
          </div>
          <div className="flex justify-center items-center gap-10 p-5">
            <div>
              <img src={downloadIcon} alt="download icon" />
              <p>Downloads</p>
              <span className="text-xl font-bold">{downloads}</span>
            </div>
            <div>
              <img src={starIcon} alt="star icon" />
              <p>Average Ratings</p>
              <span className="text-xl font-bold">{ratingAvg}</span>
            </div>
            <div>
              <img src={reviewIcon} alt="review icon" />
              <p>Total Reviews</p>
              <span className="text-xl font-bold">{reviews}</span>
            </div>
          </div>
          <button
            onClick={() => handleInstalled(id)}
            disabled={installButtonState}
            className="btn bg-green-400 p-4 rounded-xl text-white font-semibold"
          >
            {installButtonState ? `Installed (${size} MB)` : `Install Now (${size} MB)`}
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-7 border-b-2 border-gray-300 ">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              type="number"
              tickFormatter={formatXAxis}
              stroke="#6b7280"
              style={{ fontSize: "14px" }}
            />
            <YAxis
              type="category"
              dataKey="name"
              tickFormatter={formatYAxis}
              stroke="#6b7280"
              style={{ fontSize: "14px" }}
              width={60}
            />
            <Tooltip
              formatter={(value) => value.toLocaleString()}
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "8px 12px",
              }}
            />
            <Bar dataKey="count" radius={[0, 8, 8, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill="#ff8c00" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-7">
        <h2 className=" text-xl font-semibold">Description</h2>
        <p className="text-gray-500">{description}</p>
      </div>
    </div>
  );
};

export default AppDetailsCard;
