import React from "react";
import Kolkata from "./Kolkata";
import { useData } from "../context/ExampleContext";

const Mumbai = ({ gift }) => {
  const { surprise } = useData();
  return (
    <div>
      <h1>My name is {surprise.captain}</h1>
      <Kolkata gift={gift} />
    </div>
  );
};

export default Mumbai;
