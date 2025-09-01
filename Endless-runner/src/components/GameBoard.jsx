import React, { useEffect, useRef, useState } from "react";
import Dino from "../assets/Dino.png";
import Obstacle from "../assets/cactus.png";
import Score from "./Score";
import Controls from "./Controls";

import jumpSound from "../sounds/Jump.mp3";
import collisionSound from "../sounds/collision.mp3";
import scoreSound from "../sounds/score.mp3"

export default function GameBoard() {
  const [isJumping, setIsJumping] = useState(false);
  const [obstacles, setObstacles] = useState([]);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const gameInterval = useRef(null);
  const dinoRef = useRef(null);


  const jumpAudio = new Audio(jumpSound);
  const collisionAudio = new Audio(collisionSound);
  const scoreAudio = new Audio(scoreSound);


  const handleJump = () => {
    if (!isJumping && !isGameOver && !isPaused) {
      setIsJumping(true);
      jumpAudio.play();
      setTimeout(() => setIsJumping(false), 600); 
    }
  };

  
  useEffect(() => {
    if (isPaused || isGameOver) return;

    gameInterval.current = setInterval(() => {
      setObstacles((prev) => [
        ...prev,
        { id: Date.now(), left: 500, width: 40, height: 60 },
      ]);
    }, 2000);

    return () => clearInterval(gameInterval.current);
  }, [isPaused, isGameOver]);


  useEffect(() => {
    if (isPaused || isGameOver) return;

    const moveInterval = setInterval(() => {
      setObstacles((prev) =>
        prev
          .map((obs) => ({ ...obs, left: obs.left - 5 }))
          .filter((obs) => obs.left > -50)
      );
    }, 30);

    return () => clearInterval(moveInterval);
  }, [isPaused, isGameOver]);

  useEffect(() => {
    obstacles.forEach((obs) => {
      const dino = dinoRef.current.getBoundingClientRect();
      const obstacleBox = document.getElementById(`obs-${obs.id}`);
      if (!obstacleBox) return;
      const obstacle = obstacleBox.getBoundingClientRect();

      if (
        dino.right > obstacle.left &&
        dino.left < obstacle.right &&
        dino.bottom > obstacle.top
      ) {
        collisionAudio.play();
        setIsGameOver(true);
      }
    });
  }, [obstacles]);

  useEffect(() => {
    if (!isGameOver && !isPaused) {
      const scoreInterval = setInterval(() => {
        setScore((prev) => prev + 1);
        scoreAudio.play();
      }, 1000);

      return () => clearInterval(scoreInterval);
    }
  }, [isPaused, isGameOver]);

  const handleRestart = () => {
    setScore(0);
    setObstacles([]);
    setIsGameOver(false);
    setIsPaused(false);
  };

  return (
    <div className="relative w-[600px] h-[250px] border-4 border-gray-800 bg-white overflow-hidden rounded-xl shadow-lg">
      <Dino isJumping={isJumping} ref={dinoRef} />
      {obstacles.map((obs) => (
        <Obstacle key={obs.id} {...obs} />
      ))}
      <Score score={score} />

      <Controls
        isPaused={isPaused}
        setIsPaused={setIsPaused}
        handleJump={handleJump}
        handleRestart={handleRestart}
        isGameOver={isGameOver}
      />

      {isGameOver && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 text-white">
          <h2 className="text-2xl font-bold">Game Over</h2>
          <button
            onClick={handleRestart}
            className="mt-4 px-6 py-2 bg-green-500 hover:bg-green-600 rounded-lg shadow-lg"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
