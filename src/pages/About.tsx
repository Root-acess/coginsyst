import { motion } from 'framer-motion';
import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  ContactShadows,
  Line,

} from '@react-three/drei';
import { useTheme } from '../context/ThemeContext';
import { slideInLeft, slideInRight, fadeIn } from '../lib/animations';
import * as THREE from 'three';

const values = [
  {
    title: 'Security First',
    description: 'We design systems with zero-trust principles from day one.',
  },
  {
    title: 'Scale by Design',
    description: 'Every architecture is built to handle growth without rework.',
  },
  {
    title: 'No Jargon',
    description: 'We communicate clearly and directly, no buzzwords.',
  },
  {
    title: 'Remote-First',
    description: 'Our team works across time zones, delivering asynchronously.',
  },
];

type NodePoint = {
  id: string;
  position: [number, number, number];
};

type LinkPoint = {
  start: [number, number, number];
  end: [number, number, number];
};

function useNetworkTopology() {
  return useMemo(() => {
    const nodes: NodePoint[] = [
      { id: 'hub', position: [0, 0, 0] },

      { id: 'left-1', position: [-3.2, 1.5, -0.5] },
      { id: 'left-2', position: [-2.3, 0.7, 0.35] },
      { id: 'left-3', position: [-2.8, -0.9, 0.15] },

      { id: 'right-1', position: [3.0, 1.4, -0.55] },
      { id: 'right-2', position: [2.1, 0.6, 0.4] },
      { id: 'right-3', position: [2.9, -0.95, 0.12] },

      { id: 'bottom-left-1', position: [-2.4, -2.0, -0.3] },
      { id: 'bottom-left-2', position: [-0.9, -1.5, 0.5] },
      { id: 'bottom-center', position: [0.45, -2.2, -0.15] },

      { id: 'bottom-right-1', position: [2.1, -1.8, -0.3] },
      { id: 'bottom-right-2', position: [1.05, -1.2, 0.5] },
      { id: 'bottom-right-3', position: [3.55, -1.5, 0.15] },

      { id: 'top', position: [0, 2.2, 0] },
      { id: 'upper-left', position: [-1.3, 1.8, 0.15] },
      { id: 'upper-right', position: [1.3, 1.7, -0.08] },
    ];

    const byId = Object.fromEntries(
      nodes.map((n) => [n.id, n.position])
    ) as Record<string, [number, number, number]>;

    const links: LinkPoint[] = [
      { start: byId.hub, end: byId['left-1'] },
      { start: byId.hub, end: byId['right-1'] },
      { start: byId.hub, end: byId['bottom-left-1'] },
      { start: byId.hub, end: byId['bottom-right-1'] },
      { start: byId.hub, end: byId.top },
      { start: byId.hub, end: byId['upper-left'] },
      { start: byId.hub, end: byId['upper-right'] },

      { start: byId['left-1'], end: byId['left-2'] },
      { start: byId['left-2'], end: byId['left-3'] },
      { start: byId['right-1'], end: byId['right-2'] },
      { start: byId['right-2'], end: byId['right-3'] },
      { start: byId['bottom-left-1'], end: byId['bottom-left-2'] },
      { start: byId['bottom-left-2'], end: byId['bottom-center'] },
      { start: byId['bottom-right-1'], end: byId['bottom-right-2'] },
      { start: byId['bottom-right-2'], end: byId['bottom-right-3'] },

      { start: byId['upper-left'], end: byId.top },
      { start: byId.top, end: byId['upper-right'] },

      { start: byId['left-2'], end: byId['bottom-left-2'] },
      { start: byId['right-2'], end: byId['bottom-right-2'] },
      { start: byId['bottom-left-2'], end: byId['upper-left'] },
      { start: byId['bottom-right-2'], end: byId['upper-right'] },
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
  const ref = useRef<THREE.Mesh>(null!);
  const startVec = useMemo(() => new THREE.Vector3(...start), [start]);
  const endVec = useMemo(() => new THREE.Vector3(...end), [end]);
  const temp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (!ref.current) return;

    const t = (state.clock.getElapsedTime() * speed + delay) % 1;
    temp.lerpVectors(startVec, endVec, t);
    ref.current.position.copy(temp);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.04, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.4}
        roughness={0.18}
        metalness={0.35}
      />
    </mesh>
  );
}

function CoreSphere({ theme }: { theme: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  const isDark = theme === 'dark';

  useFrame((state) => {
    if (!ref.current) return;

    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.1;
    ref.current.rotation.y = t * 0.16;

    const pulse = 1 + Math.sin(t * 2) * 0.03;
    ref.current.scale.setScalar(pulse);
  });

  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.72, 5]} />
        <meshPhysicalMaterial
          color={isDark ? '#60A5FA' : '#2563EB'}
          emissive={isDark ? '#60A5FA' : '#3B82F6'}
          emissiveIntensity={isDark ? 1.4 : 0.9}
          roughness={0.12}
          metalness={0.9}
          transmission={isDark ? 0.32 : 0.18}
          thickness={1.1}
          clearcoat={1}
          clearcoatRoughness={0.04}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.06, 32, 32]} />
        <meshBasicMaterial
          color={isDark ? '#60A5FA' : '#93C5FD'}
          transparent
          opacity={isDark ? 0.08 : 0.04}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.42, 32, 32]} />
        <meshBasicMaterial
          color={isDark ? '#93C5FD' : '#BFDBFE'}
          transparent
          opacity={isDark ? 0.03 : 0.015}
        />
      </mesh>
    </group>
  );
}

function EnergyRings({ theme }: { theme: string }) {
  const ringGroup = useRef<THREE.Group>(null!);
  const isDark = theme === 'dark';

  useFrame((state) => {
    if (!ringGroup.current) return;

    const t = state.clock.getElapsedTime();
    ringGroup.current.rotation.z = t * 0.06;
    ringGroup.current.rotation.x = Math.sin(t * 0.18) * 0.025;
    ringGroup.current.rotation.y = Math.cos(t * 0.14) * 0.03;
  });

  return (
    <group ref={ringGroup}>
      {[1.22, 1.62, 2.02].map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.01, 12, 220]} />
          <meshBasicMaterial
            color={
              index === 0
                ? isDark
                  ? '#60A5FA'
                  : '#3B82F6'
                : index === 1
                ? isDark
                  ? '#7DD3FC'
                  : '#60A5FA'
                : isDark
                ? '#A5B4FC'
                : '#93C5FD'
            }
            transparent
            opacity={isDark ? 0.18 - index * 0.03 : 0.07 - index * 0.01}
          />
        </mesh>
      ))}
    </group>
  );
}

function ArchitectureNetwork({ theme }: { theme: string }) {
  const { nodes, links } = useNetworkTopology();
  const rootRef = useRef<THREE.Group>(null!);
  const isDark = theme === 'dark';

  useFrame((state) => {
    if (!rootRef.current) return;

    const t = state.clock.getElapsedTime();
    rootRef.current.rotation.y = Math.sin(t * 0.06) * 0.1;
    rootRef.current.rotation.x = Math.sin(t * 0.1) * 0.035;
  });

  return (
    <group ref={rootRef}>
      {links.map((link, i) => (
        <Line
          key={i}
          points={[link.start, link.end]}
          color={isDark ? '#8FB8FF' : '#5B78B5'}
          lineWidth={1}
          transparent
          opacity={isDark ? 0.13 : 0.07}
        />
      ))}

      {nodes.map((node) => {
        const isHub = node.id === 'hub';

        return (
          <group key={node.id} position={node.position}>
            <mesh>
              <sphereGeometry args={[isHub ? 0.16 : 0.05, 20, 20]} />
              <meshStandardMaterial
                color={isDark ? '#E0F2FE' : '#1E3A8A'}
                emissive={isDark ? '#60A5FA' : '#93C5FD'}
                emissiveIntensity={isHub ? (isDark ? 1.05 : 0.45) : isDark ? 0.6 : 0.12}
                roughness={0.24}
                metalness={0.65}
              />
            </mesh>

            {isHub ? (
              <mesh>
                <sphereGeometry args={[0.32, 32, 32]} />
                <meshBasicMaterial
                  color={isDark ? '#60A5FA' : '#3B82F6'}
                  transparent
                  opacity={isDark ? 0.08 : 0.035}
                />
              </mesh>
            ) : (
              <mesh>
                <sphereGeometry args={[0.1, 18, 18]} />
                <meshBasicMaterial
                  color={isDark ? '#CFE0FF' : '#93C5FD'}
                  transparent
                  opacity={isDark ? 0.12 : 0.04}
                />
              </mesh>
            )}
          </group>
        );
      })}

      <DataPacket
        start={nodes[0].position}
        end={nodes[13].position}
        speed={0.18}
        delay={0.0}
        color="#7DD3FC"
      />
      <DataPacket
        start={nodes[0].position}
        end={nodes[4].position}
        speed={0.22}
        delay={0.25}
        color="#93C5FD"
      />
      <DataPacket
        start={nodes[2].position}
        end={nodes[8].position}
        speed={0.26}
        delay={0.45}
        color="#A5B4FC"
      />
      <DataPacket
        start={nodes[5].position}
        end={nodes[11].position}
        speed={0.2}
        delay={0.15}
        color="#67E8F9"
      />
      <DataPacket
        start={nodes[8].position}
        end={nodes[14].position}
        speed={0.24}
        delay={0.35}
        color="#BFDBFE"
      />
    </group>
  );
}

function PremiumScene({ theme }: { theme: string }) {
  const isDark = theme === 'dark';

  return (
    <>
      <color attach="background" args={[isDark ? '#050816' : '#f8fafc']} />
      <fog attach="fog" args={[isDark ? '#050816' : '#f8fafc', 7, 20]} />

      <ambientLight intensity={isDark ? 0.45 : 0.95} />
      <directionalLight position={[4, 6, 8]} intensity={isDark ? 1.0 : 0.7} />
      <pointLight position={[-4, 2, -2]} intensity={isDark ? 1.3 : 0.55} color={isDark ? '#60A5FA' : '#93C5FD'} />
      <pointLight position={[4, -2, 2]} intensity={isDark ? 0.85 : 0.35} color={isDark ? '#22D3EE' : '#BFDBFE'} />

      <Environment preset={isDark ? 'city' : 'studio'} />

      <gridHelper
        args={[24, 24, isDark ? '#24334F' : '#D6E4F5', isDark ? '#111827' : '#E5EEF8']}
        position={[0, -3.2, 0]}
      />

      <ContactShadows
        position={[0, -2.8, 0]}
        opacity={isDark ? 0.22 : 0.1}
        scale={12}
        blur={2.5}
        far={5}
        color={isDark ? '#0B1220' : '#DCEBFA'}
      />

      <ArchitectureNetwork theme={theme} />
      <CoreSphere theme={theme} />
      <EnergyRings theme={theme} />
    </>
  );
}

function ThreeDScene() {
  const { theme } = useTheme();

  return (
    <div
      className={`absolute inset-0 z-0 pointer-events-none ${
        theme === 'dark' ? 'opacity-70' : 'opacity-20'
      }`}
    >
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 8.2], fov: 48 }}
          dpr={[1, 1.8]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <PremiumScene theme={theme} />
        </Canvas>
      </Suspense>
    </div>
  );
}

export default function About() {
  const { theme } = useTheme();

  return (
    <>
      <section className="relative mx-auto max-w-7xl overflow-hidden px-4 py-16 md:py-24">
        <ThreeDScene />

        <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div variants={slideInLeft} initial="hidden" animate="show">
            <h1
              className={`mb-4 text-3xl font-bold transition-colors duration-700 md:text-4xl ${
                theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
              }`}
            >
              We Are Coginsyst
            </h1>

            <p
              className={`mb-4 leading-relaxed transition-colors duration-700 ${
                theme === 'light' ? 'text-gray-600' : 'text-gray-300'
              }`}
            >
              Founded by senior engineers, Coginsyst combines deep technical thinking
              with a clean, no-jargon approach. Our name encodes cognition, systems,
              and insight — every solution we build is secure by design and built to scale.
              We work with enterprises, startups, and government agencies to deliver robust
              infrastructure that actually works.
            </p>

            <p
              className={`mb-6 leading-relaxed transition-colors duration-700 ${
                theme === 'light' ? 'text-gray-600' : 'text-gray-300'
              }`}
            >
              Today, we&apos;re a team of 50+ engineers across 12 countries, united by a
              passion for clean code, resilient systems, and honest communication.
            </p>

            <div className="flex flex-wrap gap-3">
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  theme === 'light'
                    ? 'bg-ice-tint text-signal-blue'
                    : 'bg-white/10 text-pulse backdrop-blur-sm'
                }`}
              >
                Remote-First
              </span>
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  theme === 'light'
                    ? 'bg-ice-tint text-signal-blue'
                    : 'bg-white/10 text-pulse backdrop-blur-sm'
                }`}
              >
                ISO 27001
              </span>
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  theme === 'light'
                    ? 'bg-ice-tint text-signal-blue'
                    : 'bg-white/10 text-pulse backdrop-blur-sm'
                }`}
              >
                SOC2 Ready
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="show"
            className={`rounded-2xl p-8 text-center backdrop-blur-sm ${
              theme === 'light'
                ? 'border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]'
                : 'bg-linear-to-br from-deep-navy/50 to-[rgba(0,7,39,0.92)]'
            }`}
          >
            <div className="text-5xl font-mono font-bold text-signal-blue">
              const
            </div>
            <div
              className={`mt-2 text-2xl font-mono transition-colors duration-700 ${
                theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
              }`}
            >
              coginsyst = intelligence;
            </div>
            <div
              className={`mt-1 text-xl font-mono transition-colors duration-700 ${
                theme === 'light' ? 'text-gray-600' : 'text-gray-300'
              }`}
            >
              // trust, scale, clarity
            </div>
          </motion.div>
        </div>
      </section>

      <section
        className={`border-y py-16 transition-colors duration-700 ${
          theme === 'light'
            ? 'border-border bg-white'
            : 'border-white/10 bg-[rgba(255,255,255,0.04)] backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <motion.h2
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={`mb-12 text-center text-3xl font-bold transition-colors duration-700 ${
              theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
            }`}
          >
            Our Values
          </motion.h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`rounded-xl p-6 text-center transition-all duration-300 ${
                  theme === 'light'
                    ? 'border border-border bg-white shadow-lg shadow-deep-navy/5'
                    : 'border border-white/10 bg-[rgba(255,255,255,0.04)] backdrop-blur-sm'
                }`}
              >
                <div className="mb-3 text-4xl">◉</div>
                <h3
                  className={`font-bold transition-colors duration-700 ${
                    theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
                  }`}
                >
                  {v.title}
                </h3>
                <p
                  className={`mt-1 text-sm transition-colors duration-700 ${
                    theme === 'light' ? 'text-gray-600' : 'text-gray-300'
                  }`}
                >
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h2
          className={`mb-4 text-3xl font-bold transition-colors duration-700 ${
            theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
          }`}
        >
          Meet the Team
        </h2>
        <p
          className={`mx-auto mb-8 max-w-xl transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}
        >
          We&apos;re a diverse group of engineers, designers, and problem solvers.
        </p>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {['AB', 'CD', 'EF', 'GH'].map((initials, i) => (
            <motion.div
              key={initials}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`rounded-xl p-4 shadow-lg transition-all duration-300 ${
                theme === 'light'
                  ? 'border border-border bg-white shadow-deep-navy/5'
                  : 'border border-white/10 bg-[rgba(255,255,255,0.04)] backdrop-blur-sm'
              }`}
            >
              <div
                className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-2xl ${
                  theme === 'light'
                    ? 'bg-ice-tint text-signal-blue'
                    : 'bg-white/10 text-pulse'
                }`}
              >
                {initials}
              </div>
              <h4
                className={`mt-3 font-bold transition-colors duration-700 ${
                  theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
                }`}
              >
                Engineer {i + 1}
              </h4>
              <p
                className={`text-xs transition-colors duration-700 ${
                  theme === 'light' ? 'text-gray-500' : 'text-gray-300'
                }`}
              >
                Lead, Engineering
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}