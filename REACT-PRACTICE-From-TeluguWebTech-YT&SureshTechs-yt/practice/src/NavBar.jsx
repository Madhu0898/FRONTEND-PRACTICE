import React from "react";
import "./NavBar.css";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="navSection">
      <ul>
        <Link to="/FirstPage">
          <li>First Page</li>
        </Link>
        <Link to="/SecondPage">
          <li>Second Page</li>
        </Link>
        <Link to="/ThirdPage">
          <li>Third Page</li>
        </Link>
        <Link to="/FourthPage">
          <li>Fourth Page</li>
        </Link>
      </ul>
    </div>
  );
};

export default NavBar;
