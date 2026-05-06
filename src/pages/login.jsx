import { useState } from "react";
import axios from "axios";

function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const signup = async () => {
    await axios.post("http://localhost:5000/api/signup", {
      name,
      email,
      password: "123456"
    });

    window.location = "/dashboard";
  };

  return (
    <div style={{ padding: "50px" }}>
      <h1>Team Task Manager</h1>

      <input
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <br />

      <input
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />

      <button onClick={signup}>Signup</button>
    </div>
  );
}

export default Login;