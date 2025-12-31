import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSignup = async (e) => {
    e.preventDefault();
    const req = await axios.post("http://localhost:3001/signup", {
      username: username,
      email: email,
      password: password,
    });
  console.log(req);
  console.log(req.data);
  console.log(req.data.isSignup, req.data.message);
  const isSignup = req.data.isSignup;
  if (isSignup) {
    alert(req.data.message);
    navigate("/login");
  } else {
    alert("signup failed");
  }}
  return (
    <div>
      <form onSubmit={handleSignup}>
        <label htmlFor="username">User Name:</label>
        <input
          type="text"
          id="username"
          name="username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <label htmlFor="email">Email ID:</label>
        <input
          type="email"
          id="email"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br></br>
        <br></br>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          name="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br></br>
        <br></br>
        <button>Submit</button>
      </form>
      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};
export default Register;
