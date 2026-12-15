import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

const shards = [
  [-4.7, 1.45, -1.8, 0.12], [-2.9, -1.2, 0.3, 0.08],
  [2.4, 1.5, -0.8, 0.1], [4.5, -0.7, -1.4, 0.07],
  [0.8, -1.9, 0.4, 0.09], [3.2, 0.15, 0.6, 0.06],
];

function FloatingShards() {
  const group = useRef(null);
  useFrame(({ pointer, clock }) => {
    if (!group.current) return;
    group.current.rotation.y = pointer.x * 0.035 + Math.sin(clock.elapsedTime * 0.12) * 0.035;
    group.current.rotation.x = -pointer.y * 0.025;
  });
  return (
    <group ref={group}>
      {shards.map(([x, y, z, size], index) => (
        <Float key={index} speed={0.45 + index * 0.07} rotationIntensity={0.7} floatIntensity={0.65}>
          <mesh position={[x, y, z]} rotation={[index * 0.31, index * 0.47, index * 0.19]}>
            <icosahedronGeometry args={[size, 0]} />
            <meshBasicMaterial color="#baff55" wireframe transparent opacity={0.48} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function AmbientScene({ reduced = false }) {
  if (reduced) return null;
  return (
    <div className="ambient-3d" aria-hidden="true">
      <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 8], fov: 48 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
        <ambientLight intensity={0.6} />
        <Suspense fallback={null}>
          <Sparkles count={78} scale={[15, 7, 5]} size={2.1} speed={0.16} opacity={0.48} color="#a6f52d" />
          <Sparkles count={24} scale={[13, 6, 4]} size={3.2} speed={0.1} opacity={0.28} color="#d5ff91" />
          <FloatingShards />
        </Suspense>
      </Canvas>
    </div>
  );
}
