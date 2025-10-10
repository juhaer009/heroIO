import React from "react";
import { toast } from "react-toastify";

const InstallCard = ({ app, onUninstall }) => {

  const handleUninstall = (id)=> {
    onUninstall(id)
    toast(`${app.title} got uninstalled`)
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 max-w-4xl my-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img className="w-14 h-14" src={app.image} alt="" />

          <div className="flex flex-col">
            <h2 className="text-lg font-medium text-gray-900">{app.title}</h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-emerald-500 text-sm font-medium flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  ></path>
                </svg>
                {app.downloads}
              </span>
              <span className="text-amber-500 text-sm font-medium flex items-center gap-1">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
                {app.ratingAvg}
              </span>
              <span className="text-gray-500 text-sm">{app.size} MB</span>
            </div>
          </div>
        </div>

        <button
          onClick={()=> handleUninstall(app.id)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Uninstall
        </button>
      </div>
    </div>
  );
};

export default InstallCard;
