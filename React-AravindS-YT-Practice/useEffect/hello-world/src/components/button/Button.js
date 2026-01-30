import React from "react";

function Button(props) {
  const { title, onClick } = props;
  return (
    <div>
      <button onClick={onClick}>{title}</button>
    </div>
  );
}

export default Button;
