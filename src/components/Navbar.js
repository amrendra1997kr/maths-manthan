import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

export default function Navbar() {
  const [user, setUser] = useState(null);

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(currentUser => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 2rem",
      backgroundColor: "#00BFFF",
      color: "#fff",
      fontWeight: "bold"
    }}>
      <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Maths Manthan</Link>

      <div>
        {user ? (
          <>
            <span style={{ marginRight: "1rem" }}>{user.email}</span>
            <button onClick={handleLogout} style={{
              padding: "0.5rem 1rem",
              borderRadius: "5px",
              backgroundColor: "#FF4500",
              color: "#fff",
              border: "none",
              cursor: "pointer"
            }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button style={{
                padding: "0.5rem 1rem",
                marginRight: "1rem",
                borderRadius: "5px",
                backgroundColor: "#fff",
                color: "#00BFFF",
                border: "none",
                cursor: "pointer"
              }}>Login</button>
            </Link>
            <Link to="/signup">
              <button style={{
                padding: "0.5rem 1rem",
                borderRadius: "5px",
                backgroundColor: "#fff",
                color: "#00BFFF",
                border: "none",
                cursor: "pointer"
              }}>Signup</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
