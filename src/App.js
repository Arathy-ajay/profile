import React, { useState, useEffect } from "react";

import "./App.css";

function App() {
  const [user, setUser] = useState("Guest");

  // Runs only when 'user' changes
  useEffect(() => {
    if (user !== "Guest") {
      console.log("User changed to Alice");
    }
  }, [user]);

  const handleLogin = () => {
    setUser("Alice");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card text-center p-4 shadow-lg profile-card">
        <h2 className="mb-3">Welcome, {user}!</h2>
        <button className="btn btn-primary" onClick={handleLogin}>
          Login as Alice
        </button>
      </div>
    </div>
  );
}

export default App;
