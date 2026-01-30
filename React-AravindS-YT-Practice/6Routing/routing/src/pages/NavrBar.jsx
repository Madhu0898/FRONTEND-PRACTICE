import React from "react";
import "./narbar.css";
import { Link, NavLink } from "react-router-dom";

const activeClassName = ({ isActive }) => (isActive ? "active-Link" : "");

const NavrBar = () => {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <NavLink
        to={{
          pathname: "/profile",
          hash: "#test",
          search: "currentPage=1&orderBy=hot",
        }}
        className={({ isActive }) => (isActive ? "active-Link" : "")}
        style={({ isActive }) => (isActive ? { color: "red" } : null)}
      >
        {({ isActive }) => {
          return isActive ? "Active Profile" : "Profile";
        }}
      </NavLink>
      <NavLink to="/discuss" className={activeClassName}>
        Discuss
      </NavLink>
    </nav>
  );
};

export default NavrBar;
