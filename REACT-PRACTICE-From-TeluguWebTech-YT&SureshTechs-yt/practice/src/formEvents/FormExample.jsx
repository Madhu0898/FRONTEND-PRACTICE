import React, { useState } from "react";
import "./FormExample.css";
import { ToastContainer, toast } from "react-toastify";

// Forms with NPM toastify

export const FormExample = () => {
  const [userName, setUserName] = useState("");
  const [newUserDetails, setNewUserDetails] = useState();

  const notify = () => {
    toast("Your data is uploaded successfully");
  };

  const getUserName = (event) => {
    setUserName(event.target.value);
  };
  const userDatails = (e) => {
    e.preventDefault();
    setNewUserDetails(userName);
    notify();
  };
  return (
    <section className="formSection">
      <h2>Hello, {newUserDetails}</h2>
      <ToastContainer />

      <div className="inputDiv">
        <form onSubmit={userDatails}>
          <input
            type="text"
            placeholder="Enter your Name"
            onChange={getUserName}
          />
          <br />
          <button className="submitBtn" type="submit">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

//Down code is Practiced by Me--------------------------------------------

// import React, { useState } from "react";

// export const FormExample = () => {
//   const [userDatails, setUserDatails] = useState("");
//   const [newUserDetails, setNewUserDetails] = useState();

//   const getData = (event) => {
//     setUserDatails(event.target.value);
//   };
//   const newdata = (e) => {
//     e.preventDefault();
//     setNewUserDetails(userDatails);
//   };

//   return (
//     <section>
//       <form onSubmit={newdata}>
//         <div>
//           <h2>{newUserDetails}</h2>
//           <input type="text" placeholder="Enter Your Name" onChange={getData} />

//           <button type="submit">Submit</button>
//         </div>
//       </form>
//     </section>
//   );
// };
