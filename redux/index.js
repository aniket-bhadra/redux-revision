// // import { legacy_createStore } from "redux";
// const legacy_createStore = Redux.legacy_createStore;

// const speakActionCreator = (text) => {
//   return {
//     type: "SPEAK",
//     text: text,
//   };
// };

// const speakReducer = (state = {}, action) => {
//   switch (action.type) {
//     case "SPEAK":
//       return {
//         text: action.text,
//       };
//     default:
//       return state;
//   }
// };
// const store = legacy_createStore(speakReducer);

// store.subscribe(() => {
//   // console.log("store changed");
//   console.log(store.getState());
// });

// store.dispatch(speakActionCreator("Robin"));
// store.dispatch(speakActionCreator("watson"));
// // store.dispatch({
// //   type: "SPEAK",
// //   text: "ricky",
// // });

//multiple state----------------------------------------------------------------------------


const { legacy_createStore, combineReducers, applyMiddleware } = Redux;
const thunk = ReduxThunk.default;

// Middleware for logging actions
const loggerMiddleware = (store) => (next) => (action) => {
  console.group(action.type);
  console.log("Previous State:", store.getState());
  console.log("Action:", action);
  const result = next(action);
  console.log("Next State:", store.getState());
  console.groupEnd();
  return result;
};


const speakActionCreator = (text) => (dispatch, getState) => {
  console.log("speakActionCreator middleware call");
  dispatch({ type: "SPEAK", text });
};

// Reducer for speak state
const speakReducer = (state = { text: "" }, action) => {
  switch (action.type) {
    case "SPEAK":
      return { text: action.text };
    default:
      return state;
  }
};

const incrementActionCreator = (value) => ({
  type: "INCREMENT",
  value,
});

const countReducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + action.value };
    default:
      return state;
  }
};

// Function to create root reducer dynamically
const createRootReducer = (asyncReducers = {}) =>
  combineReducers({
    speak: speakReducer,
    count: countReducer,
    ...asyncReducers,
  });

// Store enhancer for dynamic reducer injection
const dynamicReducers = {};
const store = legacy_createStore(
  createRootReducer(),
  applyMiddleware(loggerMiddleware, thunk)
);

// Function to inject reducers dynamically
store.injectReducer = (key, asyncReducer) => {
  dynamicReducers[key] = asyncReducer;
  store.replaceReducer(createRootReducer(dynamicReducers));
};

// Sample dynamic reducer
const dynamicReducer = (state = { dynamicValue: 0 }, action) => {
  switch (action.type) {
    case "DYNAMIC_ACTION":
      return { dynamicValue: state.dynamicValue + 1 };
    default:
      return state;
  }
};

// Subscribe to store changes
store.subscribe(() => {
  console.log("Updated Store State:", store.getState());
});

// Dispatch actions for speak
store.dispatch(speakActionCreator("Robin"));

// Dispatch actions for count
store.dispatch(incrementActionCreator(1));

// Dynamically inject a reducer and dispatch its action
store.injectReducer("dynamic", dynamicReducer);
store.dispatch({ type: "DYNAMIC_ACTION" });

// DOM Interactivity
let header = document.querySelector("h1");
header.addEventListener("click", () => console.log("header clicked!!!"));
