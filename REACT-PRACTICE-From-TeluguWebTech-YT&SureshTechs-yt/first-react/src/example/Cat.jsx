import React from "react";

function Cat() {
  return (
    <div>
      <h2>Hii this is Cat </h2>
      <p>I am Cute</p>

      <Cat1 />
    </div>
  );
}

const Cat1 = () => {
  return (
    <div>
      <h4>Hii this is Cat1</h4>
      <p>I am also Cute</p>
    </div>
  );
};

export default Cat;
