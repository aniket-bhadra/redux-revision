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

// Importing Redux
const legacy_createStore = Redux.legacy_createStore;
const combineReducers = Redux.combineReducers;

// Action Creator for speak
const speakActionCreator = (text) => {
  return {
    type: "SPEAK",
    text: text,
  };
};

// Reducer for speak state
const speakReducer = (state = { text: "" }, action) => {
  console.log("speakReducer");

  switch (action.type) {
    case "SPEAK":
      return {
        text: action.text,
      };
    default:
      return state;
  }
};

// Action Creator for count
const incrementActionCreator = (value) => {
  return {
    type: "INCREMENT",
    value: value,
  };
};

// Reducer for count state
const countReducer = (state = { count: 0 }, action) => {
  console.log("countReducer");
  switch (action.type) {
    case "INCREMENT":
      return {
        count: state.count + action.value,
      };
    default:
      return state;
  }
};

// Combine the reducers
const rootReducer = combineReducers({
  speak: speakReducer,
  count: countReducer,
});

// Create the store with the combined reducer
const store = legacy_createStore(rootReducer);

// Subscribe to store changes
store.subscribe(() => {
  // console.log("store changed");
  console.log(store.getState());
});

// Dispatch actions for speak
store.dispatch(speakActionCreator("Robin"));

// Dispatch actions for count
store.dispatch(incrementActionCreator(1));
// store.dispatch(incrementActionCreator(5));

let header = document.querySelector("h1");
let header2 = document.querySelector("h2");
header.addEventListener("click", () => console.log("header clicked!!!"));
