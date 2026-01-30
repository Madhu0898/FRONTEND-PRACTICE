import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./discuss.css";
const activeClassName = ({ isActive }) => (isActive ? "active-sub-link" : "");
const Discuss = () => {
  const navigate = useNavigate();

  const goTOProfile = async () => {
    await new Promise((r) => setTimeout(r, 2000));
    navigate("/profile");
    // delta(0, -1, +1);
    // navigate(-1);
  };

  return (
    <div>
      <nav className="sub-navbar">
        <NavLink to="/discuss/interview-experience" className={activeClassName}>
          Interview Experience
        </NavLink>
        <NavLink to="/discuss/interview-questions" className={activeClassName}>
          Interview Questions
        </NavLink>
      </nav>

      <button onClick={goTOProfile}>Navigate to Profile</button>
      <Outlet />
    </div>
  );
};

export default Discuss;
