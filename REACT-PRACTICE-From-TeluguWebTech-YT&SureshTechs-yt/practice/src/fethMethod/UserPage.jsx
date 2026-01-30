import React, { useState, useEffect } from "react";
import "./UserPage.css";
const UserDetails = "https://jsonplaceholder.typicode.com/posts";

const UserPage = () => {
  const [user, setUser] = useState([]);

  const userHandler = async () => {
    const response = await fetch(UserDetails);
    const newData = await response.json();
    setUser(newData);
  };
  useEffect(() => {
    userHandler();
  }, []);
  //   console.log(user);
  return (
    <div>
      {user.map((props) => {
        const { userId, id, title, body } = props;
        return (
          <div className="userSection">
            <h1>{userId}</h1>
            <h2>{id}</h2>
            <h3>{title}</h3>
            <h4>{body}</h4>
          </div>
        );
      })}
    </div>
  );
};

export default UserPage;
