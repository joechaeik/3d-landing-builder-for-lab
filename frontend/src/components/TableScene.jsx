import React, { useMemo, Component } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Environment, ContactShadows } from '@react-three/drei';
import Equipment3D from './Equipment3D';

/* ── Canvas Error Boundary ── */
class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('[3D Scene Error]', error, info);
  }

  /** key를 바꿔서 강제 리마운트 → 장면 재시도 */
  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          background: '#0a0a0f', color: '#aaa', gap: '12px',
        }}>
          <span style={{ fontSize: '2rem' }}>⚠️</span>
          <p style={{ margin: 0 }}>3D 장면을 불러올 수 없습니다</p>
          <p style={{ margin: 0, fontSize: '0.75rem', color: '#666' }}>
            {this.state.error?.message}
          </p>
          <button
            onClick={this.handleRetry}
            style={{
              marginTop: '8px', padding: '6px 16px',
              background: '#7c4dff', color: '#fff',
              border: 'none', borderRadius: '4px', cursor: 'pointer',
            }}
          >
            재시도
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ── Optical Table ── */
function OpticalTable({ width = 1200, depth = 600, height = 50 }) {
  // Convert mm to scene units (1 unit = 100mm)
  const w = width / 100;
  const d = depth / 100;
  const h = height / 100;

  // Generate grid of holes on table surface
  const holes = useMemo(() => {
    const pts = [];
    const spacingX = 0.25;
    const spacingZ = 0.25;
    const startX = -w / 2 + 0.3;
    const endX = w / 2 - 0.3;
    const startZ = -d / 2 + 0.3;
    const endZ = d / 2 - 0.3;
    for (let x = startX; x <= endX; x += spacingX) {
      for (let z = startZ; z <= endZ; z += spacingZ) {
        pts.push([x, h + 0.001, z]);
      }
    }
    return pts;
  }, [w, d, h]);

  return (
    <group>
      {/* Table surface */}
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Top surface line */}
      <mesh position={[0, h + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w - 0.02, d - 0.02]} />
        <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Grid holes */}
      {holes.map((pos, i) => (
        <mesh key={i} position={pos} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.02, 8]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.5} />
        </mesh>
      ))}

      {/* Table legs */}
      {[
        [-w / 2 + 0.15, 0, -d / 2 + 0.15],
        [w / 2 - 0.15, 0, -d / 2 + 0.15],
        [-w / 2 + 0.15, 0, d / 2 - 0.15],
        [w / 2 - 0.15, 0, d / 2 - 0.15],
      ].map((pos, i) => (
        <mesh key={`leg-${i}`} position={[pos[0], -0.4, pos[2]]}>
          <cylinderGeometry args={[0.05, 0.05, 0.8, 8]} />
          <meshStandardMaterial color="#444" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

/* ── Main Scene ── */
export default function TableScene({ experiment, selectedEquipmentId, onSelectEquipment, onTableClick }) {
  const tableWidth = experiment?.width || 1200;
  const tableDepth = experiment?.depth || 600;
  const tableHeight = experiment?.height || 50;
  const equipment = experiment?.equipment || [];
  const tableH = tableHeight / 100;

  return (
    <CanvasErrorBoundary>
    <Canvas
      camera={{ position: [8, 6, 8], fov: 45 }}
      style={{ background: '#0a0a0f' }}
      shadows
    >
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} castShadow />
      <directionalLight position={[-3, 5, -3]} intensity={0.3} />
      <pointLight position={[0, 4, 0]} intensity={0.3} color="#7c4dff" />

      {/* Environment for reflections */}
      <Environment preset="city" />

      {/* Click on empty space to deselect */}
      <mesh
        position={[0, -1, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={() => onTableClick?.()}
        visible={false}
      >
        <planeGeometry args={[50, 50]} />
      </mesh>

      {/* Optical Table */}
      <OpticalTable width={tableWidth} depth={tableDepth} height={tableHeight} />

      {/* Equipment */}
      {equipment.map((eq) => (
        <group key={eq.id} position={[0, tableH, 0]}>
          <Equipment3D
            equipment={eq}
            isSelected={selectedEquipmentId === eq.id}
            onClick={onSelectEquipment}
          />
        </group>
      ))}

      {/* Contact shadows */}
      <ContactShadows
        position={[0, -0.8, 0]}
        opacity={0.4}
        scale={20}
        blur={2}
      />

      {/* Floor grid */}
      <Grid
        position={[0, -0.81, 0]}
        args={[20, 20]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#1a1a2e"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#16213e"
        fadeDistance={15}
        infiniteGrid
      />

      {/* Camera controls */}
      <OrbitControls
        makeDefault
        maxPolarAngle={Math.PI / 2.1}
        minDistance={3}
        maxDistance={20}
      />
    </Canvas>
    </CanvasErrorBoundary>
  );
}
