"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 80;
const CONNECTION_DISTANCE = 2.8;
const NODE_SIZE_BASE = 0.06;
const NODE_SIZE_VAR = 0.04;

/* ── Types ── */
interface NodeData {
  base: THREE.Vector3;
  phase: THREE.Vector3;
  speed: THREE.Vector3;
  size: number;
}

/* ── Helpers ── */
function randRange(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function createNodes(): NodeData[] {
  const nodes: NodeData[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = randRange(3, 8);
    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta);
    const z = r * Math.cos(phi);
    nodes.push({
      base: new THREE.Vector3(x, y, z),
      phase: new THREE.Vector3(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2
      ),
      speed: new THREE.Vector3(
        randRange(0.2, 0.6),
        randRange(0.2, 0.6),
        randRange(0.2, 0.6)
      ),
      size: NODE_SIZE_BASE + Math.random() * NODE_SIZE_VAR,
    });
  }
  return nodes;
}

/* ── Background Particles ── */
function Starfield() {
  const count = 1200;
  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = randRange(8, 40);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      siz[i] = randRange(0.02, 0.08);
    }
    return [pos, siz];
  }, []);

  const pointsRef = useRef<THREE.Points>(null);
  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.005;
    pointsRef.current.rotation.x = clock.getElapsedTime() * 0.002;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#ffffff"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ── Network Nodes ── */
function NetworkNodes() {
  const nodes = useMemo(createNodes, []);
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const lineRef = useRef<THREE.LineSegments>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Build connection index pairs once
  const connectionIndices = useMemo(() => {
    const pairs: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].base.distanceTo(nodes[j].base) < CONNECTION_DISTANCE) {
          pairs.push(i, j);
        }
      }
    }
    return pairs;
  }, [nodes]);

  // Line geometry
  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(connectionIndices.length * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [connectionIndices]);

  // Mouse tracking
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const { camera } = useThree();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const posArray = lineGeometry.attributes.position.array as Float32Array;
    let writeIdx = 0;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const dx = Math.sin(t * n.speed.x + n.phase.x) * 0.3;
      const dy = Math.cos(t * n.speed.y + n.phase.y) * 0.3;
      const dz = Math.sin(t * n.speed.z + n.phase.z) * 0.3;

      dummy.position.set(n.base.x + dx, n.base.y + dy, n.base.z + dz);
      dummy.scale.setScalar(n.size * (1 + Math.sin(t * 2 + n.phase.x) * 0.2));
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);

      // Update line positions
      if (i < connectionIndices.length / 2) {
        // handled inside inner loop below
      }
    }
    meshRef.current!.instanceMatrix.needsUpdate = true;

    // Update connection lines
    for (let k = 0; k < connectionIndices.length; k += 2) {
      const a = connectionIndices[k];
      const b = connectionIndices[k + 1];
      const na = nodes[a];
      const nb = nodes[b];
      const ax = na.base.x + Math.sin(t * na.speed.x + na.phase.x) * 0.3;
      const ay = na.base.y + Math.cos(t * na.speed.y + na.phase.y) * 0.3;
      const az = na.base.z + Math.sin(t * na.speed.z + na.phase.z) * 0.3;
      const bx = nb.base.x + Math.sin(t * nb.speed.x + nb.phase.x) * 0.3;
      const by = nb.base.y + Math.cos(t * nb.speed.y + nb.phase.y) * 0.3;
      const bz = nb.base.z + Math.sin(t * nb.speed.z + nb.phase.z) * 0.3;
      posArray[writeIdx++] = ax;
      posArray[writeIdx++] = ay;
      posArray[writeIdx++] = az;
      posArray[writeIdx++] = bx;
      posArray[writeIdx++] = by;
      posArray[writeIdx++] = bz;
    }
    lineGeometry.attributes.position.needsUpdate = true;

    // Camera parallax
    const targetX = mouse.current.x * 1.5;
    const targetY = mouse.current.y * 1.5;
    camera.position.x += (targetX - camera.position.x) * 0.02;
    camera.position.y += (targetY - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, NODE_COUNT]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#2dacf9"
          emissiveIntensity={0.8}
          toneMapped={false}
        />
      </instancedMesh>
      <lineSegments ref={lineRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.08} />
      </lineSegments>
    </group>
  );
}

/* ── Central Glow Sphere ── */
function CentralGlow() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const s = 0.8 + Math.sin(clock.getElapsedTime()) * 0.05;
    meshRef.current.scale.setScalar(s);
  });
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial
        color="#2dacf9"
        emissive="#2dacf9"
        emissiveIntensity={2}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ── Scene Composition ── */
function Scene() {
  return (
    <>
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#000000", 10, 35]} />
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#2dacf9" distance={20} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#ffffff" distance={15} />
      <NetworkNodes />
      <CentralGlow />
      <Starfield />
    </>
  );
}

/* ── Exported Canvas Wrapper ── */
export default function NetworkScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 60, near: 0.1, far: 100 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "auto",
      }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
    >
      <Scene />
    </Canvas>
  );
}
