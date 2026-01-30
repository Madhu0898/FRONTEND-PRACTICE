// import { useState } from "react";
// import Button from "../button/Button";

function Counter(props) {
  const { value } = props;
  // const [count, setCount] = useState(value);

  // function Increment() {
  //   setCount(count + 1);
  // }
  return (
    <div>
      <h2>count : {props.value}</h2>
      {/* Button onClick={Increment} title="Increment" */}
    </div>
  );
}

export default Counter;
