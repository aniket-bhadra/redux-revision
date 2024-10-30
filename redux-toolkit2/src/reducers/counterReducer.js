import { createAction, createReducer } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

//action generators
//best practice--"whichType/actionType"
const increment = createAction("counter/increment");
const decrement = createAction("counter/decrement");
const incrementByAmount = createAction("counter/incrementByAmount");

//reducer
const counterReducer = createReducer(initialState, (builder) => {
  console.log("coutner reducer");
  builder.addCase(increment, (state) => {
    state.value++;
    //this state is not global state, but this is reducer's state.
    //return is not required.
    // state seems to mutated but its not, immer library whenever sees mutations, copied first then mutated automatically.
  });
  builder.addCase(decrement, (state) => {
    state.value--;
  });
  builder.addCase(incrementByAmount, (state, action) => {
    state.value += action.payload;
  });
});

export { increment, decrement, incrementByAmount };
export default counterReducer;
