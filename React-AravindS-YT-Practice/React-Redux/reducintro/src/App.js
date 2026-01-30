// import logo from './logo.svg';
// import "./App.css";
import React from "react";
import { connect } from "react-redux";
import { DecAction, InAction, ResetAction } from "./actions";

const App = ({ local_variable, InAction, DecAction, ResetAction }) => {
  return (
    <div className="App">
      <center>
        <h1>{local_variable}</h1> <br />
        <button onClick={() => InAction(5)}>Increment</button>
        <button onClick={DecAction}>Decrement</button>
        <button onClick={ResetAction}>Reset</button>
      </center>
    </div>
  );
};
const mapStateTOProps = (state) => ({
  local_variable: state,
});

export default connect(mapStateTOProps, { InAction, DecAction, ResetAction })(
  App
);

// What is mapStateToProps

// mapStateToProps is a function that you pass into the connect() function (from React Redux) which takes the Redux store’s state (and optionally the component’s own props) and returns an object. That object’s keys become props for the connected component.
// mapStateTOProps is used for getting all the stored values to react components.
// If we want to use state values as props we use mapStateTOProps

// Why we use mapStateToProps:
// To select only the portion of the global store state that a component needs, so the component doesn’t receive or depend on the entire store.

// What is mapStateToProps :
// mapStateToProps is a function used with the connect() API (from react‑redux) that selects which part(s) of the Redux store state your React component needs, and passes those as props to the component.

// Why we use mapStateToProps:
// It provides a clear separation: the component doesn’t need to know the entire store, just the parts it uses.
