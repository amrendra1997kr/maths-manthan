import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div style={{ textAlign: "center", marginTop: "5rem" }}>
      <h1>Welcome to Maths Manthan!</h1>
      <p>Sharpen your math skills with quizzes and track your progress.</p>
      <div style={{ marginTop: "2rem" }}>
        <Link to="/login">
          <button style={{
            padding: "0.7rem 1.5rem",
            marginRight: "1rem",
            fontSize: "1rem",
            borderRadius: "8px",
            backgroundColor: "#00BFFF",
            color: "#fff",
            border: "none"
          }}>Login</button>
        </Link>
        <Link to="/signup">
          <button style={{
            padding: "0.7rem 1.5rem",
            fontSize: "1rem",
            borderRadius: "8px",
            backgroundColor: "#32CD32",
            color: "#fff",
            border: "none"
          }}>Sign Up</button>
        </Link>
      </div>
    </div>
  );
}
