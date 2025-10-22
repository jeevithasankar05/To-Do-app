import React, { useState } from "react";

function Login({ onLogin, onSignup }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignup) {
      onSignup(username.trim(), password.trim());
    } else {
      onLogin(username.trim(), password.trim());
    }
    
    // clear inputs after action
    setUsername("");
    setPassword("");
  };

  return (
    <div className="login-container" style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{isSignup ? "🆕 Signup" : "🔐 Login"}</h1>

      <form onSubmit={handleSubmit} style={{ display: "inline-block" }}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{ display: "block", margin: "10px auto", padding: "8px" }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ display: "block", margin: "10px auto", padding: "8px" }}
        />

        <button
          type="submit"
          style={{ padding: "8px 20px", marginTop: "10px", cursor: "pointer" }}
        >
          {isSignup ? "Signup" : "Login"}
        </button>
      </form>

      <p style={{ marginTop: "15px" }}>
        {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
        <button
          type="button"
          onClick={() => setIsSignup(!isSignup)}
          style={{
            background: "none",
            border: "none",
            color: "blue",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          {isSignup ? "Login" : "Signup"}
        </button>
      </p>
    </div>
  );
}

export default Login;