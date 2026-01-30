import React, { useState } from "react";

const Circuit = () => {
  const [game, setGame] = useState(false);
  const MyGame = () => {
    return <div>I like cricketer dhoni</div>;
  };

  return <div>{game || <MyGame />}</div>;
};

export default Circuit;
