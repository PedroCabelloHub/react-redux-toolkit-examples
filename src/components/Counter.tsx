import React from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { decrement, increment, incrementByAmount, reset, selectCount } from "../feature/counter/counterSlice";

const Counter = () => {
  const count = useAppSelector(selectCount);
  const dispatch = useAppDispatch();
  return (
    <div>
      <div>{count}</div>
      <button onClick={()=>dispatch(increment())}>Increment</button>
      <button onClick={()=>dispatch(decrement())}>Decrement</button>
      <button onClick={()=>dispatch(incrementByAmount(5))}>Increment by amout</button>
      <button onClick={()=>dispatch(reset())}>Reset</button>
    </div>
  );
};

export default Counter;
