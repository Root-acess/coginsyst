import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Line } from '@react-three/drei';
import {
  AdditiveBlending,
  Group,
  Mesh,
  Vector3,
} from 'three';

type NodePoint = {
  id: string;
  position: [number, number, number];
};

type Link = {
  start: [number, number, number];
  end: [number, number, number];
};

function useNodesAndLinks() {
  return useMemo(() => {
    const nodes: NodePoint[] = [
      { id: 'hub', position: [0, 0, 0] },

      { id: 'a1', position: [-3.4, 1.6, -0.6] },
      { id: 'a2', position: [-2.4, 0.8, 0.4] },
      { id: 'a3', position: [-3.0, -0.8, 0.2] },

      { id: 'b1', position: [3.2, 1.5, -0.8] },
      { id: 'b2', position: [2.3, 0.7, 0.5] },
      { id: 'b3', position: [3.0, -0.9, 0.1] },

      { id: 'c1', position: [-2.6, -2.2, -0.5] },
      { id: 'c2', position: [-1.0, -1.6, 0.6] },
      { id: 'c3', position: [0.4, -2.4, -0.2] },

      { id: 'd1', position: [2.2, -2.0, -0.4] },
      { id: 'd2', position: [1.0, -1.3, 0.6] },
      { id: 'd3', position: [3.9, -1.7, 0.2] },

      { id: 'top', position: [0.0, 2.3, 0.0] },
      { id: 'upperLeft', position: [-1.4, 1.9, 0.2] },
      { id: 'upperRight', position: [1.5, 1.8, -0.1] },
    ];

    const byId = Object.fromEntries(nodes.map((n) => [n.id, n.position])) as Record<
      string,
      [number, number, number]
    >;

    const links: Link[] = [
      { start: byId.hub, end: byId.a1 },
      { start: byId.hub, end: byId.b1 },
      { start: byId.hub, end: byId.c1 },
      { start: byId.hub, end: byId.d1 },
      { start: byId.hub, end: byId.top },
      { start: byId.hub, end: byId.upperLeft },
      { start: byId.hub, end: byId.upperRight },

      { start: byId.a1, end: byId.a2 },
      { start: byId.a2, end: byId.a3 },
      { start: byId.b1, end: byId.b2 },
      { start: byId.b2, end: byId.b3 },
      { start: byId.c1, end: byId.c2 },
      { start: byId.c2, end: byId.c3 },
      { start: byId.d1, end: byId.d2 },
      { start: byId.d2, end: byId.d3 },

      { start: byId.upperLeft, end: byId.top },
      { start: byId.top, end: byId.upperRight },

      { start: byId.a2, end: byId.c2 },
      { start: byId.b2, end: byId.d2 },
      { start: byId.c2, end: byId.upperLeft },
      { start: byId.d2, end: byId.upperRight },
    ];

    return { nodes, links };
  }, []);
}

function DataPacket({
  start,
  end,
  speed,
  delay,
  color,
}: {
  start: [number, number, number];
  end: [number, number, number];
  speed: number;
  delay: number;
  color: string;
}) {
  const ref = useRef<Mesh>(null!);
  const startVec = useMemo(() => new Vector3(...start), [start]);
  const endVec = useMemo(() => new Vector3(...end), [end]);
  const temp = useMemo(() => new Vector3(), []);

  useFrame((state) => {
    if (!ref.current) return;

    const t = (state.clock.getElapsedTime() * speed + delay) % 1;
    temp.lerpVectors(startVec, endVec, t);
    ref.current.position.copy(temp);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.045, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.8}
        roughness={0.2}
        metalness={0.3}
      />
    </mesh>
  );
}

function ArchitectureNetwork() {
  const { nodes, links } = useNodesAndLinks();
  const rootRef = useRef<Group>(null!);

  useFrame((state) => {
    if (!rootRef.current) return;

    const t = state.clock.getElapsedTime();
    rootRef.current.rotation.y = t * 0.035;
    rootRef.current.rotation.x = Math.sin(t * 0.12) * 0.03;
  });

  return (
    <group ref={rootRef}>
      {links.map((link, i) => (
        <Line
          key={i}
          points={[link.start, link.end]}
          color="#8fb8ff"
          lineWidth={1}
          transparent
          opacity={0.14}
        />
      ))}

      {nodes.map((node) => {
        const isHub = node.id === 'hub';

        return (
          <group key={node.id} position={node.position}>
            <mesh>
              <sphereGeometry args={[isHub ? 0.16 : 0.055, 24, 24]} />
              <meshStandardMaterial
                color={isHub ? '#dbeafe' : '#a8c8ff'}
                emissive={isHub ? '#60a5fa' : '#3b82f6'}
                emissiveIntensity={isHub ? 1.3 : 0.7}
                roughness={0.25}
                metalness={0.65}
              />
            </mesh>

            {isHub ? (
              <mesh>
                <sphereGeometry args={[0.34, 32, 32]} />
                <meshBasicMaterial
                  color="#60a5fa"
                  transparent
                  opacity={0.08}
                  blending={AdditiveBlending}
                />
              </mesh>
            ) : (
              <mesh>
                <sphereGeometry args={[0.1, 18, 18]} />
                <meshBasicMaterial
                  color="#cfe0ff"
                  transparent
                  opacity={0.16}
                  blending={AdditiveBlending}
                />
              </mesh>
            )}
          </group>
        );
      })}

      <DataPacket start={nodes[0].position} end={nodes[13].position} speed={0.18} delay={0.0} color="#7dd3fc" />
      <DataPacket start={nodes[0].position} end={nodes[4].position} speed={0.22} delay={0.3} color="#93c5fd" />
      <DataPacket start={nodes[2].position} end={nodes[8].position} speed={0.26} delay={0.6} color="#a5b4fc" />
      <DataPacket start={nodes[5].position} end={nodes[11].position} speed={0.2} delay={0.2} color="#67e8f9" />
      <DataPacket start={nodes[8].position} end={nodes[14].position} speed={0.24} delay={0.45} color="#bfdbfe" />
    </group>
  );
}

function FuturisticScene() {
  return (
    <>
      <color attach="background" args={['#050816']} />
      <fog attach="fog" args={['#050816', 7, 20]} />

      <ambientLight intensity={0.52} />
      <directionalLight position={[4, 6, 8]} intensity={1.1} />
      <pointLight position={[-4, 2, -2]} intensity={1.7} color="#60a5fa" />
      <pointLight position={[4, -2, 2]} intensity={1.0} color="#22d3ee" />

      <Environment preset="city" />

      <gridHelper
        args={[24, 24, '#24334f', '#111827']}
        position={[0, -3.1, 0]}
      />

      <ArchitectureNetwork />
    </>
  );
}

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(96,165,250,0.13),transparent_28%),radial-gradient(circle_at_80%_25%,rgba(34,211,238,0.08),transparent_22%),radial-gradient(circle_at_50%_85%,rgba(255,255,255,0.04),transparent_24%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.18),rgba(2,6,23,0.74))]" />

      <Canvas
        camera={{ position: [0, 0, 8.2], fov: 50 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <FuturisticScene />
      </Canvas>
    </div>
  );
}