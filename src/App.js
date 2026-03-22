import React from "react";
import Button from "./Button";
import Form from "./Form";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const handleClick = () => alert("Clicked");

  return (
    <div className="container">
      <h1>Exp 4 Testing</h1>

      <div className="card">
        <Button onClick={handleClick} />
      </div>

      <div className="card">
        <Form />
      </div>

      <div className="card">
        <Dashboard loading={false} data={["Item1", "Item2"]} />
      </div>
    </div>
  );
}

export default App;