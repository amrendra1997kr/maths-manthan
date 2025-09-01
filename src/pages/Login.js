// src/pages/LoginPage.js
import React, { useState } from "react";
import { auth, googleProvider } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleEmailLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard"); // redirect to dashboard on success
    } catch (err) {
      let message = "Login failed. Please try again.";
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
        message = "Wrong username or password!";
      } else if (err.code === "auth/invalid-email") {
        message = "Invalid email format!";
      } else if (err.code === "auth/user-disabled") {
        message = "This user account has been disabled!";
      }
      alert(message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard"); // redirect to dashboard on success
    } catch (err) {
      alert("Google login failed. Please try again.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ margin: "0.5rem", padding: "0.5rem", width: "250px" }}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ margin: "0.5rem", padding: "0.5rem", width: "250px" }}
      />
      <br />
      <button
        onClick={handleEmailLogin}
        style={{ padding: "0.5rem 1rem", marginTop: "0.5rem" }}
      >
        Login
      </button>
      <br />
      <button
        onClick={handleGoogleLogin}
        style={{ marginTop: "1rem", padding: "0.5rem 1rem", backgroundColor: "#DB4437", color: "#fff", border: "none", borderRadius: "5px" }}
      >
        Sign in with Google
      </button>
      <p style={{ marginTop: "1rem" }}>
        Don’t have an account? <Link to="/signup">Signup</Link>
      </p>
    </div>
  );
}
