// import logo from './logo.svg';
import "./App.css";
import { Provider, useDispatch, useSelector } from "react-redux";
import store from "./store";

const Age = () => {
  console.log("Age Component rendered");
  const dispatch = useDispatch();
  const incrementAge = () => {
    dispatch({ type: "inc_age" });
  };
  const decrementAge = () => {
    dispatch({ type: "dec_age" });
  };
  return (
    <div className="box">
      <h3>Age Component</h3>
      <button onClick={incrementAge}>Increment Age</button>
      <button onClick={decrementAge}>Decrement Age</button>
    </div>
  );
};

const Counter = () => {
  console.log("Counter Component rendered");
  const dispatch = useDispatch();
  const incrementCount = () => {
    dispatch({ type: "inc_count" });
  };
  const decrementCount = () => {
    dispatch({ type: "dec_count" });
  };

  return (
    <div className="box">
      <h3>Counter Component</h3>
      <button onClick={incrementCount}>Increment count</button>
      <button onClick={decrementCount}>Decrement count</button>
    </div>
  );
};

const View = () => {
  console.log("View Component rendered");
  const age = useSelector(ageSelector);
  const count = useSelector(countSelector);

  return (
    <div>
      <p>
        <b>Age:</b> {age}
      </p>
      <p>
        <b>count:</b>
        {count}
      </p>
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <h1>App Component</h1>
      <div className="container">
        <Age />
        <Counter />
        <View />
      </div>
    </Provider>
  );
}

export default App;

export const countSelector = (state) => {
  // console.log(state);
  return state.count;
};

export const ageSelector = (state) => {
  return state.age;
};
