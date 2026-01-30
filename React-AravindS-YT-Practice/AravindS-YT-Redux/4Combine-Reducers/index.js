/*

setttings{theme}

userinfo{name}
*/

import { combineReducers, createStore } from "./redux.js";

const settingsReducer = (state = { theme: "light" }, action) => {
  if (action.type === "toggle_theme") {
    return { theme: state.theme === "light" ? "dark" : "light" };
  }
  return state;
};

const userinfoReducer = (state = { name: "Madhu" }, action) => {
  return state;
};

const rootReducer = combineReducers({
  settings: settingsReducer,
  userinfo: userinfoReducer,
});

const store = createStore(rootReducer);

const container = document.getElementById("container");
const themeButton = document.getElementById("theme");
themeButton.addEventListener("click", (e) => {
  store.dispatch({ type: "toggle_theme" });
});

store.subscribe(() => {
  const theme = store.getState().settings.theme;
  container.className = theme;
});

// Set initial theme
// const initialTheme = store.getState().settings.theme;
// container.className = initialTheme;
