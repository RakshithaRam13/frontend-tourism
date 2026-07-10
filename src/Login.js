import { useState } from "react";
import './Auth.css';
function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (
      user &&
      user.email === email &&
      user.password === password
    ) {
      alert("Login Successful");
      setPage("home");
    } else {
      alert("Invalid Email or Password");
    }
  }

  return (
    <>
    <form onSubmit={handleLogin} className="auth">
      <button onClick={() => setPage("home")} id="but">Home</button>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button>Login</button>

      <p onClick={() => setPage("signup")}>
        Don't have an account? Sign Up
      </p>
      
    </form>
    
    </>
  );
}

export default Login;