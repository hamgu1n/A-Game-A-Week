import { Cell } from "./components/Cell";

export function Board({
  board,
  onCellClick,
  turn,
  gameOver,
  winningLine,
  layerSpacing,
}) {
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
