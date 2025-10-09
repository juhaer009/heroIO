import React from "react";
import Header from "../Header/Header";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Footer/Footer";

const Root = () => {
  const { state } = useNavigation();
  //   console.log(state);
  return (
    <div>
      <Header></Header>
      {state === "loading" ? (
        <div className="flex justify-center">
          <span className="loading loading-bars loading-xl"></span>
        </div>
      ) : (
        <Outlet></Outlet>
      )}
      <Footer></Footer>
    </div>
  );
};

export default Root;
