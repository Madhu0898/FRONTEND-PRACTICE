import React from "react";
import { Outlet, useParams } from "react-router-dom";

// useParams:
//  useParams are used for

const ContestLayout = () => {
  const params = useParams();
  console.log(params);
  return (
    <div>
      <h2>Contest Layout</h2>
      <Outlet />
    </div>
  );
};

export default ContestLayout;
