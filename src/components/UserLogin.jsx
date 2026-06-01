import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  return (
    <div style={page}>
      <div style={box}>
        <h2>👤 User Login</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button
          style={btn}
          onClick={() => {
            // 👉 SIMPLE SHARED LOGIN (ALL USERS USE THIS)
            if (email && password) {
              alert("Login Successful 🍕");

              // store user session (important for all users)
              localStorage.setItem("user", email);

              navigate("/menu");
            } else {
              alert("Enter valid credentials");
            }
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

const page = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "url('/pp.png') center/cover",
};

const box = {
  background: "white",
  padding: "30px",
  borderRadius: "10px",
  width: "300px",
  textAlign: "center",
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "red",
  color: "black",
  fontWeight: "bold",
  border: "none",
};