"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const NAVY = "#1d3266";
const RED = "#E53945";
const WHITE = "#f4f5f8";

function useGlowTexture() {
  return useMemo(() => {
    const size = 128;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,0.45)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      arr[i * 3 + 2] = r * Math.cos(phi) - 2;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.028} color="#ffffff" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** A tilted orbit of small cubes — a "data ring" around the core. */
function DataRing({ count = 56, radius = 3.25 }: { count?: number; radius?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const holder = useRef<THREE.Group>(null);

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Object3D();
    const color = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      m.position.set(Math.cos(a) * radius, Math.sin(a * 3) * 0.08, Math.sin(a) * radius);
      m.rotation.set(a, a * 2, 0);
      const s = i % 7 === 0 ? 0.11 : 0.05;
      m.scale.setScalar(s);
      m.updateMatrix();
      mesh.setMatrixAt(i, m.matrix);
      mesh.setColorAt(i, color.set(i % 7 === 0 ? RED : WHITE));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count, radius]);

  useFrame((_, delta) => {
    if (holder.current) holder.current.rotation.y += delta * 0.12;
  });

  return (
    <group rotation={[0.42, 0, -0.18]}>
      <group ref={holder}>
        <instancedMesh ref={ref} args={[undefined, undefined, count]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial metalness={0.4} roughness={0.3} />
        </instancedMesh>
      </group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.006, 8, 160]} />
        <meshBasicMaterial color={RED} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

type ShardDef = {
  pos: [number, number, number];
  geo: "oct" | "box" | "tetra" | "ico" | "torus";
  color: string;
  scale: number;
  speed: number;
};

const SHARDS: ShardDef[] = [
  { pos: [-2.9, 1.7, 0.6], geo: "oct", color: RED, scale: 0.34, speed: 1.4 },
  { pos: [2.8, 1.9, -0.6], geo: "box", color: WHITE, scale: 0.36, speed: 1.1 },
  { pos: [3.1, -1.6, 0.8], geo: "tetra", color: NAVY, scale: 0.46, speed: 1.6 },
  { pos: [-2.4, -2.0, -0.4], geo: "ico", color: WHITE, scale: 0.3, speed: 1.2 },
  { pos: [-0.6, 2.75, -1.2], geo: "torus", color: RED, scale: 0.26, speed: 1.8 },
  { pos: [0.9, -2.7, 1.0], geo: "box", color: NAVY, scale: 0.3, speed: 1.3 },
  { pos: [-3.6, 0.1, -1.6], geo: "box", color: NAVY, scale: 0.22, speed: 1.5 },
  { pos: [3.7, 0.3, -1.8], geo: "oct", color: WHITE, scale: 0.2, speed: 1.7 },
];

function ShardGeometry({ geo }: { geo: ShardDef["geo"] }) {
  switch (geo) {
    case "oct":
      return <octahedronGeometry args={[1, 0]} />;
    case "box":
      return <boxGeometry args={[1, 1, 1]} />;
    case "tetra":
      return <tetrahedronGeometry args={[1, 0]} />;
    case "ico":
      return <icosahedronGeometry args={[1, 0]} />;
    case "torus":
      return <torusGeometry args={[1, 0.38, 16, 48]} />;
  }
}

function Composition({ compact, shardCount }: { compact: boolean; shardCount: number }) {
  const root = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const cage = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Group>(null);
  const glow = useGlowTexture();
  const { viewport, camera } = useThree();

  const offsetX = compact ? 0 : Math.min(viewport.width * 0.27, 4.2);
  const phone = viewport.width < 5;
  const scale = phone ? 0.44 : compact ? 0.72 : Math.min(0.92, viewport.width / 13);
  // On phones, lift the sculpture into the space above the headline.
  const offsetY = phone ? viewport.height * 0.3 : compact ? 0.6 : 0;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { pointer } = state;
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, pointer.x * 0.45, 2.5, delta);
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -pointer.y * 0.3, 2.5, delta);
    }
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.35, 2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.25, 2, delta);
    camera.lookAt(offsetX * 0.5, 0, 0);
    if (ring.current) {
      // Keep the ring mostly facing the camera so its opening stays readable.
      ring.current.rotation.x = 0.45 + Math.sin(t * 0.35) * 0.22;
      ring.current.rotation.y = Math.sin(t * 0.22) * 0.55;
      ring.current.rotation.z = t * 0.12;
    }
    if (cage.current) {
      cage.current.rotation.y = -t * 0.1;
      cage.current.rotation.z = t * 0.06;
    }
    if (core.current) core.current.scale.setScalar(1 + Math.sin(t * 1.6) * 0.04);
  });

  return (
    <group position={[offsetX, offsetY, 0]} scale={scale}>
      <group ref={root}>
        {/* Glossy navy ring */}
        <mesh ref={ring}>
          <torusGeometry args={[1.65, 0.42, 64, 160]} />
          <meshPhysicalMaterial color={NAVY} metalness={0.75} roughness={0.16} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={1.6} />
        </mesh>

        {/* Glowing red core */}
        <group ref={core}>
          <mesh>
            <sphereGeometry args={[0.72, 64, 64]} />
            <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.9} metalness={0.2} roughness={0.25} />
          </mesh>
          <sprite scale={4.2}>
            <spriteMaterial map={glow} color={RED} transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} />
          </sprite>
        </group>

        {/* Wireframe cage */}
        <mesh ref={cage}>
          <icosahedronGeometry args={[2.55, 1]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.09} />
        </mesh>

        <DataRing />

        {SHARDS.slice(0, shardCount).map((s, i) => (
          <Float key={i} speed={s.speed} rotationIntensity={1.4} floatIntensity={1.1} floatingRange={[-0.15, 0.15]}>
            <mesh position={s.pos} scale={s.scale}>
              <ShardGeometry geo={s.geo} />
              {s.color === RED ? (
                <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.35} metalness={0.4} roughness={0.25} />
              ) : (
                <meshPhysicalMaterial color={s.color} metalness={s.color === NAVY ? 0.7 : 0.15} roughness={0.18} clearcoat={1} envMapIntensity={1.3} />
              )}
            </mesh>
          </Float>
        ))}
      </group>
    </group>
  );
}

export default function HeroScene({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [settings] = useState(() => {
    const w = window.innerWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = w < 768;
    return {
      reduce,
      compact: w < 1024,
      particles: mobile ? 260 : 700,
      shards: mobile ? 5 : 8,
      dpr: (mobile ? [1, 1.5] : [1, 2]) as [number, number],
    };
  });

  // Stop rendering when the hero is off-screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={settings.dpr}
        camera={{ position: [0, 0, 9], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={settings.reduce ? "demand" : visible ? "always" : "never"}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.1;
          onReady?.();
        }}
        aria-hidden
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} />
        <pointLight position={[-4, -2, 3]} intensity={30} color={RED} distance={14} />
        <pointLight position={[4, 3, -2]} intensity={20} color="#5b7cff" distance={14} />

        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 2, 1]} />
          <Lightformer form="rect" intensity={2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
          <Lightformer form="ring" intensity={4} color={RED} position={[5, -2, 2]} rotation-y={-Math.PI / 2} scale={3} />
          <Lightformer form="rect" intensity={1.5} color="#8fa6ff" position={[0, -5, 2]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
        </Environment>

        <Composition compact={settings.compact} shardCount={settings.shards} />
        <Particles count={settings.particles} />
      </Canvas>
    </div>
  );
}
