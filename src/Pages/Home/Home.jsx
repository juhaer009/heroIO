import { useEffect, useState } from "react";
import mobileLogo from "../../assets/hero.png";
import TrendingApps from "../../components/TrendingApps/TrendingApps";
import { Link } from "react-router";

const Home = () => {
  // const [trendingAppsData, setTrendingAppsData] = useState([]);
  // useEffect(() => {
  //   fetch("TrendingApps.json")
  //     .then((res) => res.json())
  //     .then((data) => setTrendingAppsData(data));
  // }, []);
  // const trendingAppsData = useLoaderData();
    const [trendingAppsData, setTrendingAppsData] = useState([])
    useEffect(() => {
      fetch("TrendingApps.json")
        .then(res => res.json())
        .then(data => {
          setTrendingAppsData(data); 
        })
        .catch(err => console.error("Error fetching data:", err));
    }, []);
  return (
    <div className="bg-[#d2d2d24d] text-gray-800">
      <section className="text-center pt-16 px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          We Build <br /> <span className="text-purple-500">Productive</span>{" "}
          Apps
        </h1>
        <p className="mt-4 text-gray-500 max-w-2xl mx-auto leading-relaxed">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <a
            href="https://play.google.com/store/apps?hl=en"
            className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg shadow-sm transition"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="h-10"
            />
          </a>
          <a
            href="https://www.apple.com/app-store/"
            className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg shadow-sm transition"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
              alt="App Store"
              className="h-10"
            />
          </a>
        </div>

        <div className="mt-16 flex justify-center">
          <img
            src={mobileLogo}
            alt="App"
            className="w-[400px] md:w-[700px] drop-shadow-2xl"
          />
        </div>
      </section>

      <section className="bg-gradient-to-b from-purple-500 to-indigo-500 text-white text-center py-16 px-4">
        <h2 className="text-2xl md:text-3xl font-semibold mb-10">
          Trusted By Millions, Built For You
        </h2>

        <div className="flex flex-col md:flex-row justify-center gap-12">
          <div>
            <p className="text-4xl font-bold">29.6M</p>
            <p className="text-sm">Total Downloads</p>
            <p className="text-xs mt-1 opacity-80">21% More Than Last Month</p>
          </div>
          <div>
            <p className="text-4xl font-bold">906K</p>
            <p className="text-sm">Total Reviews</p>
            <p className="text-xs mt-1 opacity-80">46% More Than Last Month</p>
          </div>
          <div>
            <p className="text-4xl font-bold">132+</p>
            <p className="text-sm">Active Apps</p>
            <p className="text-xs mt-1 opacity-80">31 More Will Launch</p>
          </div>
        </div>
      </section>
        <TrendingApps trendingAppsData={trendingAppsData}></TrendingApps>

      <div className="flex justify-center py-6">
        <Link
          className=" bg-purple-600 px-6 py-3 rounded-xl text-white"
          to="/apps"
        >
          Show All
        </Link>
      </div>
    </div>
  );
};

export default Home;
