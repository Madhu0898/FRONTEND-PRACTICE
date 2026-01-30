import { createStore } from "./redux.js";

const incButton = document.getElementById("inc");
const replacer = document.getElementById("replacer");

// console.log(typeof createStore);

const reducer = (state, action) => {
  console.log("reducer", state, action);
  if (action.type === "increment") {
    return { count: state.count + 1 };
  }
  return { count: 10 };
};

const reducer2 = (state, action) => {
  console.log("reducer2", state, action);

  if (action.type === "increment") {
    return {
      count: state.count + 2,
    };
  }
  return state;
};

// 1st time reducer returns the redux state.

const store = createStore(reducer);
// console.log(store);

/*

getState: it is an function(action) that returns latest state of the store.

dispatch: it is an function that dispatchs actions to the reducer.

subscribe:it is an function(listners)


replaceReducer: it is an function(newReducer)


*/

// console.log(store.getState());
const subscriber = () => {
  console.log("inside subscriber");
  console.log(store.getState());
};
store.subscribe(subscriber);

incButton.addEventListener("click", (e) => {
  store.dispatch({ type: "increment" });
});

replacer.addEventListener("click", (e) => {
  store.replaceReducer(reducer2);
});
