import React, { Component } from "react";
import ReactDOM from "react-dom/client";
// import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

// COMPONENT :
//-------------

// Component = state + UI(html + css) + props

// h1, b, p, pre => user1 is not valid html element bcoz, starting letter is small so jsx consider this as a html element.
// so first letter of component is must and should be capital.

// What is state?

//   state is any datatype num or string or object or any datatype. That changes overtime, That data can be due to user interactions, it can be Clicking, swiping or Scrolling that the value of the state will changes we can call it a state.

// What is Props?

// Props are read only. Props are used to pass data from one component to another component. Props is an object which contains key value pairs. The key is the name of the prop and the value is the value of the prop.
// Props are used to pass data from parent component to child component.
// Props are used to make components reusable.
// Props are used to make components dynamic.

// 1. Functional Components

// function User1({ name, age }) {
//   return (
//     <div className="App">
//       <p>
//         Name:{name}, age: {age}
//       </p>
//     </div>
//   );
// }

// root.render(<User1 name="rajesh" age={25} />);

//---------------------------------------------------------------

// 2. Class Components

// class User2 extends Component {
//   constructor(props) {
//     super(props);
//     console.log(props);
//     console.log(this.props);
//   }
//   render(name, age) {
//     console.log(this.props);

//     return (
//       <div>
//         <p>
//           Name: {name} age: {age}
//         </p>
//       </div>
//     );
//   }
// }

// root.render(<User2 name="Madhu" age={25} />);
//-------------------------------------------------------

function remount() {
  return root.render(<Counter />);
}
function unmount() {
  root.render(
    <div>
      <h1>Component Unmounted</h1>
      <button onClick={remount}>Re Mount</button>
    </div>
  );
}

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 12 };
  }

  increment = () => {
    // console.log(this.state.count);
    // this.state.count += 1;
    // console.log(this.state.count);
    // root.render(<Counter />);
    this.setState({ count: this.state.count + 1 });
  };
  render() {
    // console.log(this.state);
    return (
      <div>
        <h1>Count is : {this.state.count}</h1>
        <button onClick={this.increment}>Increment</button>
        <button onClick={unmount}>UnMount Component</button>
      </div>
    );
  }
  componentDidMount() {
    console.log("component mounted");
  }
  componentDidUpdate(prevProps, preSate) {
    console.log(prevProps, preSate);
    console.log(this.props, this.state);
    console.log("component updated");
  }
  componentWillUnmount() {
    console.log("component is about to unmount");
  }
}

// component Life Cycle phases and methods.

// Phases: 1.Mounting, 2.Updating, 3.UnMounting
root.render(<Counter />);
