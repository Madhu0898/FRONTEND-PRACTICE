// import logo from "./logo.svg";
import "./App.css";
import { GiftProvider } from "./context/ExampleContext";
import NavBar from "./NavBar";
import FirstPage from "./routing/FirstPage";
import FourthPage from "./routing/FourthPage";
import SecondPage from "./routing/SecondPage";
import ThirdPage from "./routing/ThirdPage";
import Delhi from "./useContext/Delhi";
import MultiState from "./useReducer/MultiState";
import { Routes, Route } from "react-router-dom";
// import SpreadOperator from "./spreadOperator/SpreadOperator";
// import Circuit from "./circuitEvaluations/Circuit";
// import UserPage from "./fethMethod/UserPage";
// import Resize from "./EventListners";
// import { FormExample } from "./formEvents/FormExample";

const App = () => {
  const gift = "Apple";
  return (
    <div className="App">
      {/* <Resize /> */}
      {/* <FormExample /> */}
      {/* <UserPage /> */}
      {/* <Circuit /> */}
      {/* <SpreadOperator /> */}
      {/* <MultiState /> */}
      {/* <NavBar /> */}
      {/* <Routes>
        <Route path="/FirstPage" element={<FirstPage />} />
        <Route path="/SecondPage" element={<SecondPage />} />
        <Route path="/ThirdPage" element={<ThirdPage />} />
        <Route path="/FourthPage" element={<FourthPage />} />
      </Routes> */}
      {/* <FirstPage />
      <SecondPage />
      <ThirdPage />
      <FourthPage /> */}
      <GiftProvider>
        <Delhi />
      </GiftProvider>
    </div>
  );
};

export default App;
