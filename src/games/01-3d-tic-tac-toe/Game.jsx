import { Cell } from "./components/Cell";
import "./Game.css";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

// How far apart the layers sit: normal, and with "Spread layers" on.
const LAYER_SPACING = 1.8;
const SPREAD_LAYER_SPACING = 3;

export function Board({ board, onCellClick, turn, gameOver, winningLine, layerSpacing }) {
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
          layerSpacing={layerSpacing}
          onClick={() => onCellClick(index)}
        />
      ))}
    </>
  );
}

// The 3D view only. It holds no game state: the page owns the state (see
// TicTacToePage.jsx) and passes it in, so the sidebar and this view always
// show the same board.
export default function Game({
  board,
  turn,
  winningLine,
  gameOver,
  onCellClick,
  autoRotate = false,
  spreadLayers = false,
}) {
  return (
    <div className="scene">
      <Canvas camera={{ position: [8, 8, 8], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 10, 5]} intensity={2.5} />
        <OrbitControls
          rotateSpeed={2}
          enablePan={false}
          minDistance={5}
          maxDistance={20}
          autoRotate={autoRotate}
        />
        <Board
          board={board}
          onCellClick={onCellClick}
          turn={turn}
          winningLine={winningLine}
          gameOver={gameOver}
          layerSpacing={spreadLayers ? SPREAD_LAYER_SPACING : LAYER_SPACING}
        />
      </Canvas>
    </div>
  );
}
