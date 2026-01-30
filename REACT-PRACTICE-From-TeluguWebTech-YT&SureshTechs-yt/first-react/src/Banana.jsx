import React from "react";
import Cat from "./example/Cat";

function Banana() {
  return (
    <div>
      <h1>Hii this is Banana </h1>
      <p>I am very Sweet</p>
      <Banana1 />
      <Cat />
    </div>
  );
}

function Banana1() {
  return (
    <div>
      <h4>Hii this is Banana1</h4>
      <p>I am also very Sweet</p>
    </div>
  );
}

export default Banana;
