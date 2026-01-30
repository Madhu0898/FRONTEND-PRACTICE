import { legacy_createStore as createStore } from "redux";

const rootreducer = (state = { age: 25, count: 0 }, action) => {
  if (action.type === "inc_age") return { ...state, age: state.age + 1 };
  if (action.type === "dec_age") return { ...state, age: state.age - 1 };
  if (action.type === "inc_count") return { ...state, count: state.count + 1 };
  if (action.type === "dec_count") return { ...state, count: state.count - 1 };

  return state;
};
const store = createStore(rootreducer);

export default store;
