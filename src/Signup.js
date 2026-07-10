import { useState } from "react";
import './Auth.css';
function Signup({ setPage }) {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup Successful");

    setPage("login");
  }

  return (
    <>
    <form onSubmit={handleSubmit} className="auth">
      <button onClick={() => setPage("home")} id="but">Home</button>
      <h2>Sign Up</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <button>Sign Up</button>

      <p onClick={() => setPage("login")}>
        Already have an account? Login
      </p>
      
    </form>
     
    </>
  );
}

export default Signup;