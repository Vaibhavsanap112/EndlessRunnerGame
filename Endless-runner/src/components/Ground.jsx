import React from "react";
import groundImg from "../assets/ground.png";

const Ground = () => {
  return (
    <img
      src={groundImg}
      alt="Ground"
      style={{
        position: "absolute",
        bottom: "0px",
        left: "0",
        width: "100%",
        height: "30px",
      }}
    />
  );
};

export default Ground;

