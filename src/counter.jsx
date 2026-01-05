import { useState } from "react";
import "./App.css"; 

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count > 0 ? count - 1 : 0);
  const reset = () => setCount(0);

  const getMessage = () => {
    if (count === 0) return "Start clicking!";
    if (count >= 1 && count <= 4) return "Good progress";
    if (count >= 5) return "Great! You reached 5!";
  };

  return (
    <div className="counter-card fade-in">
      <h2 className="text">Smart Counter</h2>
      <h1 className="count">{count}</h1>
      <div className="btn-group">
        <button className="btn increase" onClick={increase}>Increase</button>
        <button className="btn decrease" onClick={decrease}>Decrease</button>
        <button className="btn reset" onClick={reset}>Reset</button>
      </div>
      <p className="counter-message">{getMessage()}</p>
    </div>
  );
}

export default Counter;