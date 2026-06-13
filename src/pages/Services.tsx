import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Line,
  Sparkles,
} from '@react-three/drei';
import * as THREE from 'three';

import ServiceCard from '../components/ServiceCard';
import { staggerContainer, fadeInUp } from '../lib/animations';
import { services } from '../lib/data';
import { useTheme } from '../context/ThemeContext';

type ServiceLike = {
  id: string;
  category?: string;
};

function EnterpriseNetwork3D({ theme }: { theme: 'light' | 'dark' }) {
  const groupRef = useRef<THREE.Group>(null!);
  const packetRefA = useRef<THREE.Mesh>(null!);
  const packetRefB = useRef<THREE.Mesh>(null!);
  const packetRefC = useRef<THREE.Mesh>(null!);

  const isDark = theme === 'dark';

  const nodes = useMemo(
    () => [
      { id: 'hub', position: [0, 0, 0] as [number, number, number] },
      { id: 'a', position: [-3.2, 1.4, -0.7] as [number, number, number] },
      { id: 'b', position: [-2.2, 0.5, 0.4] as [number, number, number] },
      { id: 'c', position: [3.0, 1.3, -0.6] as [number, number, number] },
      { id: 'd', position: [2.0, 0.4, 0.5] as [number, number, number] },
      { id: 'e', position: [-2.4, -1.8, -0.4] as [number, number, number] },
      { id: 'f', position: [2.4, -1.7, -0.4] as [number, number, number] },
      { id: 'g', position: [0.0, 2.1, 0.0] as [number, number, number] },
      { id: 'h', position: [-1.2, 1.7, 0.2] as [number, number, number] },
      { id: 'i', position: [1.2, 1.6, -0.1] as [number, number, number] },
    ],
    []
  );

  const links = useMemo(
    () => [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [0, 6],
      [0, 7],
      [7, 8],
      [7, 9],
      [1, 2],
      [3, 4],
      [5, 6],
      [2, 5],
      [4, 6],
      [8, 9],
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    groupRef.current.rotation.y = Math.sin(t * 0.12) * 0.12;
    groupRef.current.rotation.x = Math.sin(t * 0.08) * 0.04;

    const movePacket = (ref: React.RefObject<THREE.Mesh>, start: [number, number, number], end: [number, number, number], speed: number, offset: number) => {
      if (!ref.current) return;
      const p = ((t * speed + offset) % 1 + 1) % 1;
      ref.current.position.lerpVectors(
        new THREE.Vector3(...start),
        new THREE.Vector3(...end),
        p
      );
    };

    movePacket(packetRefA, nodes[0].position, nodes[7].position, 0.18, 0);
    movePacket(packetRefB, nodes[0].position, nodes[3].position, 0.22, 0.25);
    movePacket(packetRefC, nodes[2].position, nodes[5].position, 0.26, 0.5);
  });

  const lineColor = isDark ? '#8fb8ff' : '#5b78b5';
  const nodeColor = isDark ? '#dbeafe' : '#1e3a8a';
  const nodeGlow = isDark ? '#60a5fa' : '#93c5fd';

  return (
    <group ref={groupRef}>
      <ambientLight intensity={isDark ? 0.45 : 0.85} />
      <directionalLight
        position={[4, 6, 8]}
        intensity={isDark ? 1.0 : 0.75}
      />
      <pointLight
        position={[-4, 2, -2]}
        intensity={isDark ? 1.5 : 0.65}
        color={isDark ? '#60a5fa' : '#7dd3fc'}
      />
      <pointLight
        position={[4, -2, 2]}
        intensity={isDark ? 0.85 : 0.45}
        color={isDark ? '#22d3ee' : '#60a5fa'}
      />

      <Environment preset={isDark ? 'city' : 'studio'} />

      {links.map(([a, b], i) => (
        <Line
          key={i}
          points={[nodes[a].position, nodes[b].position]}
          color={lineColor}
          lineWidth={1}
          transparent
          opacity={isDark ? 0.14 : 0.08}
        />
      ))}

      {nodes.map((node) => {
        const isHub = node.id === 'hub';
        return (
          <group key={node.id} position={node.position}>
            <mesh>
              <sphereGeometry args={[isHub ? 0.18 : 0.06, 24, 24]} />
              <meshStandardMaterial
                color={nodeColor}
                emissive={nodeGlow}
                emissiveIntensity={isHub ? (isDark ? 1.1 : 0.55) : isDark ? 0.7 : 0.2}
                roughness={0.22}
                metalness={0.65}
              />
            </mesh>

            {isHub && (
              <>
                <mesh>
                  <sphereGeometry args={[0.34, 32, 32]} />
                  <meshBasicMaterial
                    color={nodeGlow}
                    transparent
                    opacity={isDark ? 0.08 : 0.04}
                  />
                </mesh>
                <mesh>
                  <sphereGeometry args={[0.56, 32, 32]} />
                  <meshBasicMaterial
                    color={nodeGlow}
                    transparent
                    opacity={isDark ? 0.03 : 0.015}
                  />
                </mesh>
              </>
            )}
          </group>
        );
      })}

      <mesh ref={packetRefA}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial
          color={isDark ? '#7dd3fc' : '#1d4ed8'}
          emissive={isDark ? '#7dd3fc' : '#60a5fa'}
          emissiveIntensity={1.5}
          roughness={0.18}
          metalness={0.35}
        />
      </mesh>
      <mesh ref={packetRefB}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial
          color={isDark ? '#93c5fd' : '#2563eb'}
          emissive={isDark ? '#93c5fd' : '#60a5fa'}
          emissiveIntensity={1.5}
          roughness={0.18}
          metalness={0.35}
        />
      </mesh>
      <mesh ref={packetRefC}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial
          color={isDark ? '#67e8f9' : '#0891b2'}
          emissive={isDark ? '#67e8f9' : '#22d3ee'}
          emissiveIntensity={1.5}
          roughness={0.18}
          metalness={0.35}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -3.05, 0]}>
        <torusGeometry args={[6.5, 0.01, 12, 180]} />
        <meshBasicMaterial
          color={isDark ? '#5b7fc9' : '#cbd5e1'}
          transparent
          opacity={isDark ? 0.16 : 0.08}
        />
      </mesh>

      {isDark && (
        <Sparkles
          count={45}
          scale={10}
          size={1.5}
          speed={0.2}
          opacity={0.2}
          color="#bfdbfe"
        />
      )}
    </group>
  );
}

function Services3D({ theme }: { theme: 'light' | 'dark' }) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`absolute inset-0 pointer-events-none ${
        isDark ? 'opacity-55' : 'opacity-22'
      }`}
    >
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 48 }}
        dpr={[1, 1.6]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <color attach="background" args={[isDark ? '#050816' : '#f8fafc']} />
        <fog attach="fog" args={[isDark ? '#050816' : '#f8fafc', 8, 22]} />
        <EnterpriseNetwork3D theme={theme} />
        <ContactShadows
          position={[0, -3, 0]}
          opacity={isDark ? 0.25 : 0.12}
          scale={12}
          blur={2.5}
          far={4}
          color={isDark ? '#0b1220' : '#dbeafe'}
        />
      </Canvas>
    </div>
  );
}

export default function Services() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [filter, setFilter] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-120px' });

  const categories = useMemo(() => {
    const raw = services.map((s) => {
      const item = s as ServiceLike;
      return item.category ?? item.id.split('-')[0] ?? 'other';
    });

    return ['All', ...Array.from(new Set(raw))].map(
      (c) => c.charAt(0).toUpperCase() + c.slice(1)
    );
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'All') return services;

    return services.filter((s) => {
      const item = s as ServiceLike;
      const category = (item.category ?? item.id.split('-')[0] ?? '').toLowerCase();
      return category === filter.toLowerCase();
    });
  }, [filter]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate mx-auto max-w-7xl overflow-hidden px-4 py-20 md:py-28"
    >
      <Services3D theme={theme} />

      <div
        className={`absolute inset-0 ${
          isDark
            ? 'bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_28%),radial-gradient(circle_at_top_right,rgba(6,182,212,0.10),transparent_24%),linear-gradient(180deg,rgba(2,6,23,0.92),rgba(2,6,23,0.96))]'
            : 'bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_28%),radial-gradient(circle_at_top_right,rgba(6,182,212,0.06),transparent_24%),linear-gradient(180deg,#ffffff,#f8fafc)]'
        }`}
      />

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -22 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <div
            className={`mb-4 inline-flex items-center rounded-full border px-4 py-1 text-[11px] font-medium tracking-[0.28em] backdrop-blur-md ${
              isDark
                ? 'border-cyan-400/15 bg-cyan-400/10 text-cyan-100/90'
                : 'border-blue-200 bg-blue-50 text-blue-700/90'
            }`}
          >
            ENTERPRISE CAPABILITIES
          </div>

          <motion.h2
            className={`text-4xl font-semibold tracking-tight md:text-6xl ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.08, duration: 0.6 }}
          >
            What We Build
          </motion.h2>

          <motion.p
            className={`mx-auto mt-4 max-w-2xl text-sm leading-7 md:text-base ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.16, duration: 0.55 }}
          >
            Infrastructure, AI, data, and automation systems designed with precision,
            clarity, and scale in mind.
          </motion.p>
        </motion.div>

        <motion.div
          className="mb-10 flex flex-wrap justify-center gap-2"
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.22, duration: 0.55 }}
        >
          {categories.map((cat, index) => {
            const active = filter === cat;

            return (
              <motion.button
                key={cat}
                onClick={() => setFilter(cat)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                initial={{ opacity: 0, x: -8 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.25 + index * 0.04 }}
                className={[
                  'rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-xl transition-all duration-300',
                  active
                    ? isDark
                      ? 'border-cyan-300/25 bg-cyan-300/15 text-white shadow-[0_0_30px_rgba(34,211,238,0.12)]'
                      : 'border-blue-200 bg-blue-50 text-blue-700 shadow-[0_0_18px_rgba(59,130,246,0.10)]'
                    : isDark
                    ? 'border-white/10 bg-white/5 text-slate-200 hover:border-white/20 hover:bg-white/10'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50',
                ].join(' ')}
              >
                {cat}
              </motion.button>
            );
          })}
        </motion.div>

        <motion.div
          layout
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((s) => (
              <motion.div
                key={s.id}
                layout
                variants={fadeInUp}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative"
              >
                <div
                  className={`absolute -inset-0.5 rounded-[1.25rem] opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100 ${
                    isDark
                      ? 'bg-linear-to-r from-cyan-400/30 via-blue-500/20 to-slate-400/10'
                      : 'bg-linear-to-r from-blue-300/20 via-cyan-300/15 to-slate-300/10'
                  }`}
                />
                <div
                  className={`relative rounded-[1.25rem] p-1 backdrop-blur-xl ${
                    isDark
                      ? 'border border-white/10 bg-white/5 shadow-[0_24px_80px_rgba(0,0,0,0.35)]'
                      : 'border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]'
                  }`}
                >
                  <ServiceCard {...s} showFeatures showLink />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className={`mx-auto mt-10 max-w-md rounded-3xl px-6 py-10 text-center backdrop-blur-xl ${
              isDark
                ? 'border border-white/10 bg-white/5 text-slate-200'
                : 'border border-slate-200 bg-white text-slate-700 shadow-[0_20px_60px_rgba(15,23,42,0.08)]'
            }`}
          >
            <div className="mb-3 text-4xl">🔍</div>
            <p className={`text-lg font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>
              No services match this filter.
            </p>
            <p className={`mt-2 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Try another category to explore the capability set.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}