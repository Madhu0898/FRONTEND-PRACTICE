export const InAction = (value) => async (dispatch) => {
  dispatch({
    type: "INCREMENT",
    payload: value,
  });
};
export const DecAction = () => async (dispatch) => {
  dispatch({
    type: "DECREMENT",
  });
};

export const ResetAction = () => async (dispatch) => {
  dispatch({
    type: "RESET",
  });
};
