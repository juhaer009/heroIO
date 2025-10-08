import React from "react";
import logo from "../../assets/logo.png";
import { Link, NavLink } from "react-router";
import gitLogo from "../../assets/git.png"
import './Header.css'

const Header = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm p-5">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/apps">Apps</NavLink>
            </li>
            <li>
              <NavLink to="/installations">Installations</NavLink>
            </li>
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl text-purple-800">
          {" "}
          <img className="h-14" src={logo} alt="" /> Hero.IO
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-[16px] font-bold">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/apps">Apps</NavLink>
          </li>
          <li>
            <NavLink to="/installations">Installations</NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <a href="https://github.com/juhaer009" className="btn btn-primary"> <img src={gitLogo} alt="" /> Contribute</a>
      </div>
    </div>
  );
};

export default Header;
