import React from "react";
import { useData } from "../context/ExampleContext";
const Bangalore = () => {
  const { surprise } = useData();
  return (
    <div>
      <h2> Hii this is Bengalore, {surprise.game} is Received from Delhi </h2>
    </div>
  );
};

export default Bangalore;
