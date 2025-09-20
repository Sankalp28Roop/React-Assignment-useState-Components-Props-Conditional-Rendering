import React from "react";
import Greeting from "./Greeting";
import "./index.css";

function App() {
  return (
    <div className="container">
      <h1>Greeting App</h1>
      <Greeting name="Alice" />
      <Greeting />
    </div>
  );
}

export default App;