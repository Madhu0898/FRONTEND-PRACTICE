import React from "react";
import Bangalore from "./Bangalore";

const Hyderabad = ({ gift }) => {
  return (
    <div>
      <h2>I am Hyderabad</h2>
      <Bangalore gift={gift} />
    </div>
  );
};

export default Hyderabad;
