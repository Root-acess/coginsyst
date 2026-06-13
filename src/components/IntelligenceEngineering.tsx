import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from "three";
import {
  Text,
  OrbitControls,
  Environment,
  Float,
  Points,
  PointMaterial,
  Sparkles,
} from '@react-three/drei';
import {
  AdditiveBlending,
  Group,
  Mesh,
  Vector3,
} from 'three';

type SceneProps = {
  isCrushed: boolean;
  setIsCrushed: React.Dispatch<React.SetStateAction<boolean>>;
};

function useSmoothMouse() {
  const target = useRef(new Vector3(0, 0, 0));
  const current = useRef(new Vector3(0, 0, 0));
  const { mouse } = useThree();

  useFrame(() => {
    target.current.set(mouse.x, mouse.y, 0);
    current.current.lerp(target.current, 0.08);
  });

  return current;
}

function CoreSphere({ active }: { active: boolean }) {
  const ref = useRef<Mesh>(null!);

  useFrame((state) => {
    if (!ref.current) return;

    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.18;
    ref.current.rotation.y = t * 0.28;

    const pulse = 1 + Math.sin(t * 2.2) * (active ? 0.08 : 0.04);
    ref.current.scale.setScalar(pulse);
  });

  return (
    <mesh ref={ref} castShadow receiveShadow>
      <icosahedronGeometry args={[0.72, 8]} />
      <meshPhysicalMaterial
        color={active ? '#00E5FF' : '#2C6FEB'}
        emissive={active ? '#00E5FF' : '#2C6FEB'}
        emissiveIntensity={active ? 2.8 : 1.2}
        roughness={0.08}
        metalness={0.95}
        transmission={0.35}
        thickness={1.4}
        clearcoat={1}
        clearcoatRoughness={0.05}
      />
    </mesh>
  );
}

function EnergyRings({ active }: { active: boolean }) {
  const ringGroup = useRef<Group>(null!);

  useFrame((state) => {
    if (!ringGroup.current) return;
    const t = state.clock.getElapsedTime();
    ringGroup.current.rotation.z = t * 0.08;
    ringGroup.current.rotation.x = Math.sin(t * 0.35) * 0.06;
    ringGroup.current.rotation.y = Math.cos(t * 0.25) * 0.08;
  });

  return (
    <group ref={ringGroup}>
      {[1.15, 1.55, 1.95].map((radius, index) => (
        <Float
          key={radius}
          speed={1 + index * 0.5}
          rotationIntensity={0.6 + index * 0.2}
          floatIntensity={0.7 + index * 0.2}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius, 0.016, 16, 240]} />
            <meshBasicMaterial
              color={active ? '#00E5FF' : '#7BA7FF'}
              transparent
              opacity={0.55 - index * 0.08}
              blending={AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function NeuralNetwork({ active }: { active: boolean }) {
  const nodePositions = useMemo(() => {
    const nodes: [number, number, number][] = [];
    for (let i = 0; i < 42; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.6 + Math.random() * 1.9;
      nodes.push([
        Math.sin(phi) * Math.cos(theta) * r,
        Math.cos(phi) * r * 0.7,
        Math.sin(phi) * Math.sin(theta) * r,
      ]);
    }
    return nodes;
  }, []);

  const lines = useMemo(() => {
    const pairs: Array<[[number, number, number], [number, number, number]]> = [];
    for (let i = 0; i < nodePositions.length; i++) {
      const a = nodePositions[i];
      const b = nodePositions[(i + 1) % nodePositions.length];
      if (Math.random() > 0.38) pairs.push([a, b]);
    }
    return pairs;
  }, [nodePositions]);

  const groupRef = useRef<Group>(null!);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.05;
    groupRef.current.rotation.x = Math.sin(t * 0.22) * 0.04;
  });

  return (
    <group ref={groupRef}>
      {lines.map((pair, i) => {
        const [a, b] = pair;
        const points = [a[0], a[1], a[2], b[0], b[1], b[2]] as const;

        return (
          <line key={i}>
           <bufferGeometry>
  <primitive
    attach="attributes-position"
    object={
      new THREE.BufferAttribute(
        new Float32Array(points),
        3
      )
    }
  />
</bufferGeometry>
            <lineBasicMaterial
              color={active ? '#00E5FF' : '#6EA8FF'}
              transparent
              opacity={0.22}
              blending={AdditiveBlending}
            />
          </line>
        );
      })}

      {nodePositions.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial
            color={active ? '#BFFBFF' : '#B7CCFF'}
            transparent
            opacity={0.95}
            blending={AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

function DataStreams({ active }: { active: boolean }) {
  const streamRef = useRef<Group>(null!);

  const streams = useMemo(() => {
    return new Array(18).fill(0).map((_, i) => ({
      pos: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 8,
      ] as [number, number, number],
      speed: 0.25 + Math.random() * 0.45,
      delay: i * 0.17,
    }));
  }, []);

  useFrame((state) => {
    if (!streamRef.current) return;
    const t = state.clock.getElapsedTime();
    streamRef.current.rotation.y = t * 0.03;
    streamRef.current.rotation.x = Math.sin(t * 0.15) * 0.03;
  });

  return (
    <group ref={streamRef}>
      {streams.map((s, i) => (
        <Float
          key={i}
          speed={s.speed}
          rotationIntensity={0.2}
          floatIntensity={0.8}
        >
          <mesh position={s.pos}>
            <cylinderGeometry args={[0.01, 0.01, active ? 1.2 : 0.8, 8]} />
            <meshBasicMaterial
              color={active ? '#00E5FF' : '#6EA8FF'}
              transparent
              opacity={0.35}
              blending={AdditiveBlending}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function ParticleSystem({ isCrushed }: { isCrushed: boolean }) {
  const particlesRef = useRef<any>(null);
  const targetPositionsRef = useRef<Float32Array | null>(null);

  const initialPositions = useMemo(() => {
    const count = 4500;
    const pos = new Float32Array(count * 3);
    const radius = 4.2;

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = radius * Math.cbrt(Math.random());

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }

    return pos;
  }, []);

  if (!targetPositionsRef.current) {
    const count = initialPositions.length / 3;
    const crushed = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      crushed[i * 3] = (Math.random() - 0.5) * 0.18;
      crushed[i * 3 + 1] = (Math.random() - 0.5) * 0.18;
      crushed[i * 3 + 2] = (Math.random() - 0.5) * 0.18;
    }

    targetPositionsRef.current = crushed;
  }

  useFrame((state) => {
    if (!particlesRef.current) return;

    const geometry = particlesRef.current.geometry;
    const currentPos = geometry.attributes.position.array as Float32Array;
    const target = isCrushed ? targetPositionsRef.current! : initialPositions;
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < currentPos.length; i += 3) {
      const wave =
        Math.sin(t * 0.6 + i * 0.01) * 0.0015 +
        Math.cos(t * 0.4 + i * 0.02) * 0.001;

      currentPos[i] += (target[i] - currentPos[i]) * 0.03 + wave;
      currentPos[i + 1] += (target[i + 1] - currentPos[i + 1]) * 0.03 + wave;
      currentPos[i + 2] += (target[i + 2] - currentPos[i + 2]) * 0.03 + wave;
    }

    geometry.attributes.position.needsUpdate = true;
    particlesRef.current.rotation.y = t * 0.04;
  });

  return (
    <Points
      ref={particlesRef}
      positions={initialPositions}
      stride={3}
      frustumCulled={false}
    >
      <PointMaterial
        size={0.035}
        color={isCrushed ? '#00E5FF' : '#8CB7FF'}
        transparent
        opacity={0.88}
        sizeAttenuation
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </Points>
  );
}

function FloatingLabels({ active }: { active: boolean }) {
  const labels = useMemo(
    () => [
      { text: 'AI', pos: [-2.6, 1.0, 0.2] as [number, number, number] },
      { text: 'CLOUD', pos: [2.4, 0.7, -0.3] as [number, number, number] },
      { text: 'DATA', pos: [-2.0, -0.8, 0.5] as [number, number, number] },
      { text: 'SECURITY', pos: [2.1, -1.0, 0.2] as [number, number, number] },
      { text: 'AUTOMATION', pos: [0.0, 1.7, -0.4] as [number, number, number] },
    ],
    []
  );

  return (
    <>
      {labels.map((item, index) => (
        <Float
          key={item.text}
          speed={1 + index * 0.15}
          rotationIntensity={0.2}
          floatIntensity={0.55}
        >
          <Text
            position={item.pos}
            fontSize={0.16}
            color={active ? '#D9FFFF' : '#EAF2FF'}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.08}
          >
            {item.text}
          </Text>
        </Float>
      ))}
    </>
  );
}

function Scene({ isCrushed, setIsCrushed }: SceneProps) {
  const groupRef = useRef<Group>(null!);
  const mouse = useSmoothMouse();

  useFrame((state) => {
    if (!groupRef.current) return;

    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y =
      mouse.current.x * 0.22 + Math.sin(t * 0.1) * 0.04;
    groupRef.current.rotation.x =
      mouse.current.y * 0.12 + Math.sin(t * 0.08) * 0.03;
  });

  return (
    <>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.45}
        maxPolarAngle={Math.PI / 1.7}
        minPolarAngle={Math.PI / 2.4}
      />

      <Environment preset="city" />

      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 4]} intensity={1.3} />
      <pointLight
        position={[-4, -2, 3]}
        intensity={1.4}
        color={isCrushed ? '#00E5FF' : '#2C6FEB'}
      />
      <pointLight position={[3, 1, -4]} intensity={1.1} color="#A6C8FF" />

      <group ref={groupRef}>
        <Sparkles
          count={100}
          size={2}
          speed={0.45}
          scale={8}
          opacity={0.35}
          color={isCrushed ? '#00E5FF' : '#A3C7FF'}
        />

        <NeuralNetwork active={isCrushed} />
        <DataStreams active={isCrushed} />
        <EnergyRings active={isCrushed} />
        <CoreSphere active={isCrushed} />
        <ParticleSystem isCrushed={isCrushed} />
        <FloatingLabels active={isCrushed} />

        <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.8}>
          <Text
            position={[0, 0, 0.95]}
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.ttf"
            fontSize={0.34}
            color={isCrushed ? '#BFFBFF' : '#FFFFFF'}
            anchorX="center"
            anchorY="middle"
            maxWidth={7}
            letterSpacing={0.02}
          >
            INTELLIGENCE ENGINEERING
          </Text>
        </Float>

        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.7}>
          <Text
            position={[0, -0.42, 0.92]}
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.ttf"
            fontSize={0.13}
            color={isCrushed ? '#6EEBFF' : '#AFC7FF'}
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.18}
          >
            ENTERPRISE AI • DATA • CLOUD • AUTOMATION
          </Text>
        </Float>

        <mesh
          onClick={() => setIsCrushed((v) => !v)}
          position={[0, 0, 0]}
          visible={false}
        >
          <sphereGeometry args={[3.2, 32, 32]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      </group>
    </>
  );
}

export default function IntelligenceEngineering() {
  const [isCrushed, setIsCrushed] = useState(false);

  return (
    <div className="relative h-125 w-full overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(82,136,255,0.22),transparent_35%),linear-gradient(135deg,#020617_0%,#06142f_45%,#030712_100%)] shadow-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.10),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),transparent_30%,rgba(255,255,255,0.03))]" />

      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Scene isCrushed={isCrushed} setIsCrushed={setIsCrushed} />
        </Suspense>
      </Canvas>

      <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center px-4">
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-center text-xs tracking-[0.28em] text-slate-200/80 backdrop-blur-md">
          Coginsyst-Intelligence Engineering
        </div>
      </div>
    </div>
  );
}