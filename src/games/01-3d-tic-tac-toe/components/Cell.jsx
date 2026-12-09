import { DoubleSide } from "three";
import { Edges } from "@react-three/drei";
import { toCoords, SIZE } from "../logic";
import { PLAYERS } from "../player";
import { useState } from "react";

const SPACING = 1.2;
const OFFSET = ((SIZE - 1) * SPACING) / 2;
// The cell box is only 15% opaque, so its glow needs a boost to match the solid spheres.
const BOX_GLOW_BOOST = 1.2;

export function Cell({
  player = null,
  index,
  onClick,
  turn,
  gameOver,
  isInWinningLine,
  layerSpacing, // set by Game.jsx, which owns the normal/spread values
}) {
  // Centres the stack vertically around 0, whatever the spacing.
  const layerOffset = ((SIZE - 1) * layerSpacing) / 2;
  let [hovered, setHovered] = useState(false);

  const canPlay = !player && !gameOver;
  const showHover = hovered && canPlay;
  const hoverColor = PLAYERS[turn].color;
  const markColor = PLAYERS[player]?.color ?? null;

  let glowPlayer = null;
  if (isInWinningLine) {
    glowPlayer = PLAYERS[player]; // winner's glow
  } else if (showHover) {
    glowPlayer = PLAYERS[turn]; // current player's glow
  }

  const [x, y, z] = toCoords(index);

  return (
    <group
      position={[
        x * SPACING - OFFSET,
        z * layerSpacing - layerOffset,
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
          emissive={glowPlayer?.color ?? "black"}
          emissiveIntensity={(glowPlayer?.glowIntensity ?? 0) * BOX_GLOW_BOOST}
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
            emissiveIntensity={PLAYERS[player].glowIntensity}
          />
        </mesh>
      )}
    </group>
  );
}
