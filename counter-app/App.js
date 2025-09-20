import React, { useState } from "react";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div className="container">
      <h1>Counter App</h1>
      <h2>Count: {count}</h2>
      {count < 0 && <p className="warning">Counter cannot be negative!</p>}
      <div className="buttons">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
      </div>
    </div>
  );
}

export default App;