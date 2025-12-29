import viteLogo from "/vite.svg";
import { useAppDispatch, useAppSelector } from "../hooks/redux.hooks";
import {
  decrementBy,
  getCounterValue,
  incrementBy,
} from "../store/counter.slice";

function CounterPage() {
  const dispatch = useAppDispatch();

  const count = useAppSelector(getCounterValue);
  return (
    <div>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <h1>Counter: {count}</h1>
      <div>
        <button
          aria-label="increamtnet value"
          onClick={() => dispatch(incrementBy(3))}
        >
          Increamtnet
        </button>
        <button
          aria-label="decreamtnet value"
          onClick={() => dispatch(decrementBy(2))}
        >
          Decreamtnet
        </button>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </div>
  );
}

export default CounterPage;
