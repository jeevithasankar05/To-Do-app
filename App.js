import React, { useState } from "react";
import Login from "./Login";
import TodoApp from "./TodoApp";
import "./Style.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [users, setUsers] = useState([
    { username: "admin", password: "1234" },
    { username: "jeevi", password: "abcd" },
  ]);

  // 🔑 Login
  const handleLogin = (username, password) => {
    const userFound = users.find(
      (user) => user.username === username && user.password === password
    );
    if (userFound) {
      setIsLoggedIn(true);
    } else {
      alert("Invalid Username or Password ❌");
    }
  };

  // 🆕 Signup
  const handleSignup = (username, password) => {
    const exists = users.find((user) => user.username === username);
    if (exists) {
      alert("User already exists ❌");
    } else {
      setUsers([...users, { username, password }]);
      alert("Signup Successful ✅ Now Login!");
    }
  };

  return (
    <div>
      {isLoggedIn ? (
        <TodoApp onLogout={() => setIsLoggedIn(false)} />
      ) : (
        <Login onLogin={handleLogin} onSignup={handleSignup} />
      )}
    </div>
  );
}

export default App;