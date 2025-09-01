import React, { useEffect, useState } from "react";

const AnimatedBadge = ({ score, children }) => {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setScale(1.2), 100); // pop effect
    const timeout2 = setTimeout(() => setScale(1), 400);   // settle
    return () => {
      clearTimeout(timeout);
      clearTimeout(timeout2);
    };
  }, []);

  return (
    <span style={{
      display: "inline-block",
      transform: `scale(${scale})`,
      transition: "transform 0.3s",
      padding: "0.2rem 0.5rem",
      borderRadius: "5px",
      fontWeight: "bold",
      backgroundColor: score >= 60 ? "#FFD700" : score >= 40 ? "#C0C0C0" : score >= 20 ? "#CD7F32" : "#00BFFF",
      color: "#fff",
      marginLeft: "0.5rem"
    }}>
      {children}
    </span>
  );
};

export default AnimatedBadge;
