import React, { useReducer, useEffect } from "react";

// Syntax of UseReducer

// const[state, dispatch]=useReducer(function, initialState)

//------------------------------------------------------------------

// UseReducer :

// It manages multiple states
// action types

const FETCH_INIT = "FETCH_INT";
const FETCH_START = "FETCH_START";
const FETCH_ERROR = "FETCH_ERROR";

const initialState = {
  loading: true,
  data: null,
  error: null,
};

const dataReducer = (state, action) => {
  switch (action.type) {
    case FETCH_INIT:
      return { ...state, loading: true, error: null };
    case FETCH_START:
      return { ...state, loading: false, data: action.payload };
    case FETCH_ERROR:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
const MultiState = () => {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  const dataHandler = async () => {
    try {
      dispatch({ type: FETCH_INIT });
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      const newData = await response.json();
      dispatch({ type: FETCH_START, payload: newData });
    } catch (error) {
      dispatch({ type: FETCH_ERROR });
    }
  };

  useEffect(() => {
    dataHandler();
  }, []);

  return (
    <div>
      {state.loading && <h3>Loading...</h3>}
      {state.data && (
        <div>
          {state.data.map((item) => {
            return (
              <div key={item.id}>
                <h2>{item.name}</h2>
              </div>
            );
          })}
        </div>
      )}
      {state.error && <div> {alert(state.error)}</div>}
    </div>
  );
};

export default MultiState;
