// import { legacy_createStore } from "redux";
const legacy_createStore = Redux.legacy_createStore;

const speakActionCreator = (text) => {
  return {
    type: "SPEAK",
    text: text,
  };
};

const speakReducer = (state = {}, action) => {
  switch (action.type) {
    case "SPEAK":
      return {
        text: action.text,
      };
    default:
      return state;
  }
};
const store = legacy_createStore(speakReducer);

store.subscribe(() => {
  console.log("store changed");
  console.log(store.getState());
});

store.dispatch(speakActionCreator("Robin"));
store.dispatch(speakActionCreator("watson"));
store.dispatch({
  type: "SPEAK",
  text: "ricky",
});
