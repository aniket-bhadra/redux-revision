import { updateName } from "../reducers/profile";
import { useDispatch, useSelector } from "react-redux";

const Profile = () => {
  const dispatch = useDispatch();
  const profileName = useSelector((state) => state.profile.name);
  const testMismatchedAction = () => {
    // Dispatch with an incorrect prefix "counter/" instead of "profile/"
    dispatch({ type: "counter/updateName", payload: "Alice" });
  };
  return (
    <div>
      <h1>Profile Name: {profileName}</h1>
      <button onClick={() => dispatch(updateName("Bob"))}>Update Name</button>
      <button onClick={testMismatchedAction}>Test Mismatched Action</button>
    </div>
  );
};

export default Profile;
