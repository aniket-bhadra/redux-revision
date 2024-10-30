import { createAction, createReducer } from "@reduxjs/toolkit";

const initialProfileState = { name: "" };

// Action creator with "profile/" prefix
const updateName = createAction("profile/updateName");

const profileReducer = createReducer(initialProfileState, (builder) => {
  console.log("profile Reducer")
  builder.addCase(updateName, (state, action) => {
    state.name = action.payload;
  });
});

export { updateName };
export default profileReducer;
