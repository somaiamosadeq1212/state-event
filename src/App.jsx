import { useState } from "react";
import Counter from "./counter";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const handleToggle = () => setLoggedIn(!loggedIn);

  return (
    <div className="app-container">
      <h1 className="text">Smart Counter + Login Panel</h1>
      <br /> <br />  <br /> 
      <button
        className={`login-btn ${loggedIn ? "logout" : "login"}`}
        onClick={handleToggle}
      >
        {loggedIn ? "Log Out" : "Log In"}
      </button>

      <h2 className={`login-message ${loggedIn ? "fade-in" : "fade-out"}`}>
        {loggedIn ? "Welcome! To Smart Counter!" : "Please login to use the counter"}
      </h2>

      {loggedIn && <Counter />}
    </div>
  );
}

export default App;