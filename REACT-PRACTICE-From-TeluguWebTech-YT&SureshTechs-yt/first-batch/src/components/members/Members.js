import React from "react";
import "./Members.css";

export function Member(props) {
  const { name, city } = props;

  //   const valuesname = props.name;
  //   const valuescity = props.city;

  return (
    <div className="member-card">
      <h2>{name}</h2>
      <p className="member-sub-heading">{city}</p>
    </div>
  );
}
