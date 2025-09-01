const Score = ({ score, highScore }) => {
  return (
    <div className="absolute top-2 right-4 text-lg font-bold text-gray-800">
      <p>Score: {score}</p>
      <p>High: {highScore}</p>
    </div>
  );
};

export default Score;
