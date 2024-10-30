import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./reducers/counterReducer.js";
import profileReducer from "./reducers/profile.js";

const store = configureStore({
  reducer: {
    counter: counterReducer, //acess it-state.counter
    profile: profileReducer,
  },
});

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);

// Redux-toolkit uses the type in the action to determine the relevant reducer.
// Only the reducer associated with the type is executed.
// When you define counter: counterReducer in configureStore, counter becomes the "slice" name in the global state. So, actions like "counter/increment" will be routed to counterReducer because they start with "counter/".
// The "counter" prefix in "counter/increment" (or "counter/decrement") should match the slice name (counter) defined in configureStore.

// In Redux:
// If there is only one reducer, it will be called for every dispatched action. Whether it updates the state depends on whether the action type matches any case in the reducer.
// If there are multiple reducers, all of them will be called each time an action is dispatched. Each reducer goes through its cases to check if the action type matches.
// If a match is found, that reducer updates its part of the state.
// If no match is found, the reducer returns the current state without changes.
// Summary: All reducers run for each action, but only those with matching action types update their slice of state.

// In Redux: Even if one reducer matches and updates the state, all other reducers will still run for that action. Each reducer is independent, so Redux doesn't stop at the first match—it calls all reducers and lets each one decide if it should act based on the action type.

// In Redux Toolkit with the builder callback: Only the matching reducer for a slice is called, unlike in regular Redux. If the action type matches a specific slice (e.g., "counter/increment"), only counterReducer will handle it. Other slice reducers won’t run, making Redux Toolkit more efficient in this setup.
