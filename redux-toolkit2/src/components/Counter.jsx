import { useState } from "react";
export default function Counter() {
  const [counter, setCounter] = useState(0);
  const amount = 10;
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "400px"
        }}
      >
        <button onClick={() => setCounter((prevCounter) => prevCounter + 1)}>
          increment
        </button>
        <button onClick={() => setCounter((prevCounter) => prevCounter - 1)}>
          decrement
        </button>
        <button
          onClick={() => setCounter((prevCounter) => prevCounter + amount)}
        >
          increment by amount
        </button>
      </div>
      <h4> {counter} </h4>
    </>
  );
}
