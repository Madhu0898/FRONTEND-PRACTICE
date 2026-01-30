// import logo from "./logo.svg";
import "./App.css";

//props

import FirstComp from "./FirstComp";
import SecondComp from "./SecondComp";
import ThirdComp from "./ThirdComp";
import FourthComp from "./FourthComp";

//props destructuring:
//-------------------
// import Child from "./Child";

let Person1 = {
  name: "Madhu",
  city: "Telangana",
  vlg: "Mittapally",
  Hno: `6 - 6 / 4`,
};

// Props : Passing data from one component to another component is called proops

function App() {
  return (
    <div className="App">
      <FirstComp name={Person1.name} />
      <SecondComp name={Person1.city} />
      <ThirdComp name={Person1.vlg} />
      <FourthComp name={Person1.Hno} />
    </div>
  );
}

//props destructuring

// function App() {
//   return (
//     <div>
//       <Child name={Person1} />
//     </div>
//   );
// }

export default App;
