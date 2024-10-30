import { useDispatch, useSelector } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
} from "../reducers/counterReducer";
export default function Counter() {
  //to acess global state anywhere in the app-- useSelector
  const count = useSelector((state) => state.counter.value);
//to acess global dispatch function -- useDispatch
  const dispatch = useDispatch();
  const amount = 10;
  // console.log(increment);
  // console.log(decrement);
  // console.log(incrementByAmount);
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "400px",
        }}
      >
        <button onClick={() => dispatch(increment())}>increment</button>
        <button onClick={() => dispatch(decrement())}>decrement</button>
        <button onClick={() => dispatch(incrementByAmount(amount))}>
          increment by amount
        </button>
      </div>
      <h4> {count} </h4>
    </>
  );
}
