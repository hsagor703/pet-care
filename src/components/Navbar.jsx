import React, { use, useState } from "react";
import { Link, NavLink } from "react-router";
import logo from "../assets/pet-care-logo-3.png";
import avatar from "../assets/avatar.png";
import guest from "../assets/guest.jpeg";
import { AuthContext } from "../Providers/AuthProvider";
import toast from "react-hot-toast";

const Navbar = () => {
  const [hover, setHover] = useState(false);
  const { user, logOut } = use(AuthContext);
  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("logout successfully");
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.code);
      });
  };
  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/service">Service</NavLink>
      </li>
      <li>
        <NavLink to="/profile">Profile</NavLink>
      </li>
    </>
  );
  return (
    <div className="bg-base-300 ">
      <div className="navbar container mx-auto py-5 mb-10">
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
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <img className="w-10 -ml-2 mr-2" src={logo} alt="" />
          <a className="text-2xl font-semibold">
            Pet <span className="text-green-500">Care</span>
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          <div
            className="relative"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <img
              className="w-10 rounded-full mr-2"
              src={user ? user?.photoURL : avatar}
              alt={user ? user.displayName : "guest"}
            />

            {hover && (
              <p className="absolute top-14 left-5 -translate-x-1/2 bg-black text-white text-sm px-3 py-1 rounded-md shadow-md whitespace-nowrap">
                {user?.displayName}
              </p>
            )}
          </div>

          {user ? (
            <button
              onClick={handleLogout}
              className="btn bg-blue-600 text-white px-10"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="btn bg-blue-600 text-white px-10">
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
