import { useState } from "react";
import { currentPlayer, emptyBoard, findWin, isLegalMove, play } from "./logic";
import { Cell } from "./components/Cell";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

export function Board({ board, onCellClick, turn, gameOver, winningLine }) {
  return (
    <>
      {board.map((value, index) => (
        <Cell
          key={index}
          index={index}
          turn={turn}
          player={value}
          gameOver={gameOver}
          isInWinningLine={winningLine.includes(index)}
          onClick={() => onCellClick(index)}
        />
      ))}
    </>
  );
}

export default function Game() {
  const [board, setBoard] = useState(emptyBoard());
  const turn = currentPlayer(board);
  const win = findWin(board);
  const winner = win?.player ?? null;
  const winningLine = win?.line ?? [];
  const isFull = board.every((cell) => cell !== null);
  const isDraw = !winner && isFull;

  let status;

  if (winner === "X") {
    status = "Blue wins!";
  } else if (winner === "O") {
    status = "Orange wins!";
  } else if (isDraw) {
    status = "It's a draw!";
  } else {
    status = turn === "X" ? "It's blue's turn..." : "It's orange's turn...";
  }

  function handleClick(index) {
    if (!isLegalMove(board, index)) {
      return;
    }

    setBoard(play(board, index));
  }

  return (
    <>
      <title>3D Tic-Tac-Toe</title>
      <div className="hud">
        <h1>3D Tic-Tac-Toe</h1>
        <p>{status}</p>
        {(winner || isDraw) && (
          <button onClick={() => setBoard(emptyBoard())}>Reset Board</button>
        )}
      </div>
      <div className="scene">
        <Canvas camera={{ position: [8, 8, 8], fov: 50 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[5, 10, 5]} intensity={2.5} />
          <OrbitControls
            rotateSpeed={2}
            enablePan={false}
            minDistance={5}
            maxDistance={20}
          />
          <Board
            board={board}
            onCellClick={handleClick}
            turn={turn}
            winningLine={winningLine}
            gameOver={Boolean(winner) || isDraw}
          />
        </Canvas>
      </div>
    </>
  );
}
