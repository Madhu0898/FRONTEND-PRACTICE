// import logo from './logo.svg';
import "./App.css";
import { useState } from "react";

function App() {
  const [count, setcount] = useState(0);
  function Increment() {
    setcount(count + 1);
  }
  function Decrement() {
    setcount(count - 1);
  }
  function Reset() {
    setcount(0);
  }
  return (
    <div>
      <div className="scoreboard-container flex-center">
        <h1 className="score">{count}</h1>
      </div>
      <div className="flex-center">
        <button className="incrementbtn" onClick={Increment}>
          Increment +1
        </button>
        <button className="decrementbtn" onClick={Decrement}>
          Decrement -1
        </button>
        <button className="resetbtn" onClick={Reset}>
          Reset 0
        </button>
      </div>
    </div>
  );
}

export default App;
