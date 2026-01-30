// Function currying:
//--------------------

// const add1 = (a, b) => {
//   return a + b;
// };
// console.log(add1(10, 20));

//---------------------------------------

// const add2 = (a) => {
//   return (b) => {
//     return a + b;
//   };
// };

// console.log(add2(10)(20));

// const addToTen = add2(10);

// console.log(addToTen(20));
// console.log(addToTen(30));
// console.log(addToTen(40));

//------------------------------------

// const add3 = (a) => {
//   return (b) => {
//     return (c) => {
//       return a + b + c;
//     };
//   };
// };
// console.log(add3(10)(20)(30));

//-----------------------------------------------

// const add4 = (a) => (b) => (c) => a + b + c;

// console.log(add4(10)(20)(30));

//-----------------------------------------------------------------

// dispatch(action) => middleware(action) => reducer(action)

// Redux middlewares :
//--------------------

import { createStore, applyMiddleware } from "./redux.js";

const incButton = document.getElementById("inc");
const view = document.getElementById("view");

const reducer = (state = { count: 0 }, action) => {
  // console.log("inside reducer", action);
  if (action.type === "inc") {
    return { count: state.count + 1 };
  }
  if (action.type === "dec") {
    return { count: state.count - 1 };
  }
  return state;
};

const m1 = (store) => (next) => async (action) => {
  // bussiness logics
  console.log("inside first middleware");
  await new Promise((r) => setTimeout(r, 3000));
  next(action);
};

const m2 = (store) => (next) => async (action) => {
  console.log("inside second middleware");
  await new Promise((r) => setTimeout(r, 2000));
  next(action);
};

const store = createStore(reducer, applyMiddleware(m1, m2));
// console.log("store created");
incButton.addEventListener("click", (e) => {
  store.dispatch({ type: "inc" });
});

store.subscribe(() => {
  view.innerText = store.getState().count;
});
