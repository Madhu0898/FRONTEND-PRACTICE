import React from "react";
const Child = (props) => {
  const { name, city, vlg, Hno } = props.name;
  //   console.log(props);
  return (
    <section>
      <div>{name}</div>
      <div>{city}</div>
      <div>{vlg}</div>
      <div>{Hno}</div>
    </section>
  );
};
export default Child;
