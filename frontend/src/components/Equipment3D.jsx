import React, { useRef } from 'react';
import { EQUIPMENT_TYPES } from '../equipmentTypes';

/* ── Beaker: translucent cylinder ── */
function Beaker({ color, opacity }) {
  return (
    <group>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.25, 0.22, 0.8, 32, 1, true]} />
        <meshStandardMaterial color={color} transparent opacity={opacity} roughness={0.05} metalness={0.1} />
      </mesh>
      {/* Bottom */}
      <mesh position={[0, 0.0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.22, 32]} />
        <meshStandardMaterial color={color} transparent opacity={Math.min(opacity + 0.2, 1)} roughness={0.05} metalness={0.1} />
      </mesh>
    </group>
  );
}

/* ── Flask: cone body + cylinder neck ── */
function Flask({ color, opacity }) {
  return (
    <group>
      {/* Body */}
      <mesh position={[0, 0.25, 0]}>
        <coneGeometry args={[0.35, 0.5, 32, 1, true]} />
        <meshStandardMaterial color={color} transparent opacity={opacity} roughness={0.05} metalness={0.1} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.3, 16]} />
        <meshStandardMaterial color={color} transparent opacity={Math.min(opacity + 0.1, 1)} roughness={0.05} metalness={0.1} />
      </mesh>
      {/* Bottom */}
      <mesh position={[0, 0.0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.35, 32]} />
        <meshStandardMaterial color={color} transparent opacity={Math.min(opacity + 0.2, 1)} roughness={0.05} metalness={0.1} />
      </mesh>
    </group>
  );
}

/* ── Light Source: cylinder with emissive glow ── */
function LightSource({ color }) {
  return (
    <group>
      {/* Housing */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 0.5, 16]} />
        <meshStandardMaterial color="#555555" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Lens / emitter */}
      <mesh position={[0, 0.55, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
      </mesh>
      {/* Point light */}
      <pointLight position={[0, 0.6, 0]} color={color} intensity={1} distance={3} />
    </group>
  );
}

/* ── Power Supply: box with panel details ── */
function PowerSupply({ color }) {
  return (
    <group>
      {/* Main body */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.6, 0.4, 0.35]} />
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Front panel */}
      <mesh position={[0, 0.2, 0.176]}>
        <boxGeometry args={[0.55, 0.35, 0.01]} />
        <meshStandardMaterial color="#222222" metalness={0.3} roughness={0.5} />
      </mesh>
      {/* Display */}
      <mesh position={[0, 0.28, 0.185]}>
        <boxGeometry args={[0.3, 0.12, 0.005]} />
        <meshStandardMaterial color="#00e676" emissive="#00e676" emissiveIntensity={0.5} />
      </mesh>
      {/* Knobs */}
      {[-0.15, 0, 0.15].map((x, i) => (
        <mesh key={i} position={[x, 0.1, 0.185]}>
          <cylinderGeometry args={[0.03, 0.03, 0.02, 16]} />
          <meshStandardMaterial color="#333" metalness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/* ── PC Tower: tall box ── */
function PCTower({ color }) {
  return (
    <group>
      {/* Case */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[0.25, 0.8, 0.5]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Front panel */}
      <mesh position={[0, 0.4, 0.251]}>
        <boxGeometry args={[0.22, 0.75, 0.005]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.3} roughness={0.6} />
      </mesh>
      {/* Power LED */}
      <mesh position={[-0.08, 0.7, 0.255]}>
        <sphereGeometry args={[0.012, 8, 8]} />
        <meshStandardMaterial color="#4caf50" emissive="#4caf50" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

/* ── Monitor: thin screen + stand ── */
function Monitor({ color }) {
  return (
    <group>
      {/* Screen */}
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[0.8, 0.5, 0.03]} />
        <meshStandardMaterial color={color} metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Screen face */}
      <mesh position={[0, 0.55, 0.016]}>
        <boxGeometry args={[0.72, 0.42, 0.005]} />
        <meshStandardMaterial color="#1565c0" emissive="#1565c0" emissiveIntensity={0.3} />
      </mesh>
      {/* Stand neck */}
      <mesh position={[0, 0.2, -0.05]}>
        <boxGeometry args={[0.05, 0.25, 0.05]} />
        <meshStandardMaterial color="#555" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Stand base */}
      <mesh position={[0, 0.02, -0.03]}>
        <boxGeometry args={[0.3, 0.04, 0.2]} />
        <meshStandardMaterial color="#555" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ── Component map ── */
const EQUIPMENT_COMPONENTS = {
  beaker: Beaker,
  flask: Flask,
  light_source: LightSource,
  power_supply: PowerSupply,
  pc: PCTower,
  monitor: Monitor,
};

/* ── Main Equipment3D Component ── */
export default function Equipment3D({ equipment, isSelected, onClick }) {
  const groupRef = useRef();
  const typeInfo = EQUIPMENT_TYPES[equipment.type];
  const Component = EQUIPMENT_COMPONENTS[equipment.type];

  if (!Component || !typeInfo) return null;

  return (
    <group
      ref={groupRef}
      position={[equipment.position_x, equipment.position_y, equipment.position_z]}
      rotation={[equipment.rotation_x, equipment.rotation_y, equipment.rotation_z]}
      scale={equipment.scale}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(equipment);
      }}
    >
      <Component color={typeInfo.color} opacity={typeInfo.opacity} />

      {/* Selection highlight */}
      {isSelected && (
        <mesh position={[0, 0.4, 0]}>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshBasicMaterial color="#7c4dff" transparent opacity={0.1} wireframe />
        </mesh>
      )}
    </group>
  );
}
