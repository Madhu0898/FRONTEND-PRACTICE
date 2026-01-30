import "./EventListners.css";
import React, { useState, useEffect } from "react";

const Resize = () => {
  const [screenSize, setScreenSize] = useState({
    width: window.innerwidth,
    height: window.innerHeight,
  });

  const UpdatedScreenSize = () => {
    setScreenSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  };

  useEffect(() => {
    window.addEventListener(`resize`, UpdatedScreenSize);
    return () => {
      window.removeEventListener(`resize`, UpdatedScreenSize);
    };
  }, []);

  return (
    <div id="id1">
      <h>Now We Can See Our ScreenSize automatically </h>
      <h3>Resize the Window to see the Screen size:</h3>
      <p style={{ color: "Red" }}>width: {screenSize.width}px</p>
      <p style={{ color: "Red" }}>Height: {screenSize.height}px</p>
    </div>
  );
};

export default Resize;
