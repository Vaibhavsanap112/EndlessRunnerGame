const Dino = ({ y, isDucking }) => {
  return (
    <div
      className="absolute left-10 bg-green-700 rounded"
      style={{
        bottom: y,
        width: "40px",
        height: isDucking ? "20px" : "40px",
        transition: "height 0.1s ease-in-out",
      }}
    />
  );
};

export default Dino;