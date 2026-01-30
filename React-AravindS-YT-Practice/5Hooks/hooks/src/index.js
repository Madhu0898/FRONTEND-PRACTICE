import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
// import { Counter } from "./UseState";
import App from "./Use-Effect";
import UseRef from "./Use-Ref";
import UseCallback from "./Use-Callback";

import Home from "./UseContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

const index = () => {
  return (
    <StrictMode>
      {/* <Counter /> */}
      {/* <App /> */}
      {/* <UseRef /> */}
      {/* <UseCallback /> */}
      <Home />
    </StrictMode>
  );
};
//--------------------------------------------------------
//useEffect Working in UnMounting phase (Cleanup Example):

// Unmount function to demonstrate cleanup in useEffect
// const unmount = () => {
//   root.render(<p>Component unmounted</p>);
// };
// root.render(
//   <div>
//     <App />
//     <button onClick={unmount}>Unmount App Component</button>
//   </div>
// );

root.render(index());
