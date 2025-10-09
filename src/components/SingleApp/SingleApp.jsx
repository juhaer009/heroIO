import React from "react";
import downloadIcon from "../../assets/icon-downloads.png";
import ratingIcon from "../../assets/icon-ratings.png";
import { Link } from "react-router";

const SingleApp = ({ app }) => {
  const {id, title, downloads, ratingAvg, image } = app;
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <Link to={`/apps/${id}`}>
        <figure className="bg-gray-100 m-5 rounded-xl">
          <img className="w-70 h-70 p-7" src={image} alt="app icon" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <div className="card-actions justify-between">
            <div className="badge badge-outline text-green-500">
              <img className="h-4" src={downloadIcon} alt="" /> {downloads}
            </div>
            <div className="badge badge-outline text-orange-400">
              <img className="h-4" src={ratingIcon} alt="" /> {ratingAvg}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default SingleApp;
