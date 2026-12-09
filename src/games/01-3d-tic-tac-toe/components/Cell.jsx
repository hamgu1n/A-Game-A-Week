import { DoubleSide } from "three";
import { Edges } from "@react-three/drei";
import { toCoords, SIZE } from "../logic";
import { useState } from "react";

const SPACING = 1.2;
const OFFSET = ((SIZE - 1) * SPACING) / 2;
const LAYER_SPACING = SPACING * 1.5;
const LAYER_OFFSET = ((SIZE - 1) * LAYER_SPACING) / 2;

export function Cell({
  player = null,
  index,
  onClick,
  turn,
  gameOver,
  isInWinningLine,
}) {
  let [hovered, setHovered] = useState(false);

  const canPlay = !player && !gameOver;
  const showHover = hovered && canPlay;
  const hoverColor = turn === "X" ? "blue" : "orange";

  let markColor = null;
  if (player) {
    markColor = player === "X" ? "blue" : "orange";
  }

  let glow = "black";
  if (isInWinningLine) {
    glow = markColor; // winner's color
  } else if (showHover) {
    glow = hoverColor; // current player's color
  }

  const [x, y, z] = toCoords(index);

  return (
    <group
      position={[
        x * SPACING - OFFSET,
        z * LAYER_SPACING - LAYER_OFFSET,
        y * SPACING - OFFSET,
      ]}
    >
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          if (e.delta > 4) return;
          onClick();
        }}

        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}

        onPointerOut={() => {
          setHovered(false);
        }}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="lightgray"
          transparent
          opacity={0.15}
          depthWrite={false}
          emissive={showHover || isInWinningLine ? glow : "black"}
          emissiveIntensity={1.3}
          side={DoubleSide}
        />
        <Edges color={showHover ? hoverColor : "#555"} />
      </mesh>

      {player && (
        <mesh>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial
            color={markColor}
            emissive={isInWinningLine ? markColor : ""}
            emissiveIntensity={1}
          />
        </mesh>
      )}
    </group>
  );
}
