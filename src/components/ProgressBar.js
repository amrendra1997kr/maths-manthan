import React from "react";

const ProgressBar = ({ progress }) => {
  return (
    <div style={{
      backgroundColor: "#ddd",
      borderRadius: "10px",
      height: "20px",
      width: "100%",
      marginTop: "0.5rem"
    }}>
      <div style={{
        width: `${progress}%`,
        height: "100%",
        borderRadius: "10px",
        backgroundColor: "#00BFFF",
        transition: "width 1s ease-in-out"
      }}></div>
    </div>
  );
};

export default ProgressBar;
