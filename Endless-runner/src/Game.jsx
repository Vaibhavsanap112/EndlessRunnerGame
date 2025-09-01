import React, { useEffect, useRef, useState } from "react";
import Dino from "./components/Dino";
import Obstacle from "./components/Obstacle";
import Score from "./components/Score";

const Game = () => {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [dinoY, setDinoY] = useState(0);
  const [isDucking, setIsDucking] = useState(false);

  const velocity = useRef(0);
  const gravity = 0.5;
  const jumpStrength = -10;

  const obstacleX = useRef(600);
  const obstacleType = useRef("cactus");
  const speed = useRef(3);

  const requestRef = useRef(null);

  // ✅ Load high score on mount
  useEffect(() => {
    const savedHighScore = localStorage.getItem("highScore");
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
  }, []);

  // ✅ Save high score whenever it updates
  useEffect(() => {
    localStorage.setItem("highScore", highScore);
  }, [highScore]);

  // Handle jump
  const handleJump = () => {
    if (dinoY === 0 && !isPaused && !isGameOver) {
      velocity.current = jumpStrength;
    }
  };

  // Handle duck
  const handleDuck = (isKeyDown) => {
    if (!isPaused && !isGameOver) {
      setIsDucking(isKeyDown);
    }
  };

  // Main game loop
  const gameLoop = () => {
    if (isPaused || isGameOver) return;

    // Physics
    velocity.current += gravity;
    let newY = dinoY + velocity.current;

    if (newY <= 0) {
      newY = 0;
      velocity.current = 0;
    }
    setDinoY(newY);

    // Move obstacle
    obstacleX.current -= speed.current;
    if (obstacleX.current < -60) {
      obstacleX.current = 600 + Math.random() * 200;
      obstacleType.current = Math.random() > 0.5 ? "cactus" : "bird";
      setScore((s) => {
        const newScore = s + 1;
        // ✅ Update high score when score increases
        if (newScore > highScore) {
          setHighScore(newScore);
        }
        return newScore;
      });

      if (speed.current < 12) speed.current += 0.2;
    }

    // Collision detection
    const dinoHeight = isDucking ? 20 : 40;

    if (obstacleType.current === "cactus") {
      if (obstacleX.current < 80 && obstacleX.current > 40 && newY < 40) {
        setIsGameOver(true);
        cancelAnimationFrame(requestRef.current);
        return;
      }
    } else {
      if (
        obstacleX.current < 80 &&
        obstacleX.current > 40 &&
        newY < 60 &&
        !isDucking
      ) {
        setIsGameOver(true);
        cancelAnimationFrame(requestRef.current);
        return;
      }
    }

    requestRef.current = requestAnimationFrame(gameLoop);
  };

  // Start game + keyboard
  useEffect(() => {
    if (!isGameOver && !isPaused) {
      requestRef.current = requestAnimationFrame(gameLoop);
    }

    const handleKeyDown = (e) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        handleJump();
      }
      if (e.code === "ArrowDown") {
        e.preventDefault();
        handleDuck(true);
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === "ArrowDown") {
        handleDuck(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [isGameOver, isPaused]);

  const handleRestart = () => {
    setScore(0);
    setDinoY(0);
    obstacleX.current = 600;
    velocity.current = 0;
    speed.current = 3;
    obstacleType.current = "cactus";
    setIsGameOver(false);
    setIsPaused(false);
    requestRef.current = requestAnimationFrame(gameLoop);
  };

  return (
    <div className="relative w-full h-72 border-4 border-gray-400 bg-gradient-to-t from-gray-200 to-blue-100 overflow-hidden rounded-lg">
      {!isGameOver ? (
        <>
          <Dino y={dinoY} isDucking={isDucking} />
          <Obstacle x={obstacleX.current} type={obstacleType.current} />
          <Score score={score} highScore={highScore} />

          {/* Pause Button */}
          <button
            onClick={() => setIsPaused((prev) => !prev)}
            className="absolute top-2 left-2 px-3 py-1 bg-yellow-500 text-white font-bold rounded shadow"
          >
            {isPaused ? "Resume" : "Pause"}
          </button>

          {/* Restart Button */}
          <button
            onClick={handleRestart}
            className="absolute top-2 left-24 px-3 py-1 bg-red-500 text-white font-bold rounded shadow"
          >
            Restart
          </button>

          {isPaused && (
            <>
              <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold bg-black bg-opacity-40 text-white">
                Paused
              </div>
              <button
                onClick={handleRestart}
                className="absolute top-2 left-24 px-3 py-1 bg-red-500 text-white font-bold rounded shadow"
              >
                Restart
              </button>
            </>
          )}
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-xl font-bold text-red-600">
          <p>Game Over! Score: {score}</p>
          <p className="text-gray-700">High Score: {highScore}</p>
          <button
            onClick={handleRestart}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded shadow"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default Game;
