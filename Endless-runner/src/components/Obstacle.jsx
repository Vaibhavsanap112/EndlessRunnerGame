const Obstacle = ({ x }) => {
  return (
    <div
      className="absolute bottom-0 bg-red-600"
      style={{
        left: x,
        width: "20px",
        height: "40px",
      }}
    />
  );
};

export default Obstacle;
