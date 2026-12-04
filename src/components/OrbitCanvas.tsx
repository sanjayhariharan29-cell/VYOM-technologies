"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { siteContent } from "@/data/content";
import type { OrbitLayerId } from "./OrbitScrollProvider";

type OrbitConfig = (typeof siteContent.hero.orbits)[number];

type OrbitCanvasProps = {
  highlightedLayer: OrbitLayerId;
  scrollProgress: number;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onProjectLabel: (id: OrbitLayerId, x: number, y: number, visible: boolean) => void;
  onHoverLayer: (layer: OrbitLayerId | null) => void;
  onSelectLayer: (layer: OrbitLayerId) => void;
};

function createStarPositions(): Float32Array {
  const count = 700;
  const positions = new Float32Array(count * 3);
  let seed = 1337;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const u = rand();
    const v = rand();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const radius = 12 + rand() * 22; // 12 to 34

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }

  return positions;
}

function Starfield() {
  const positions = useMemo(() => createStarPositions(), []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#8FA3C2"
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  );
}

function CoreSphere({ reducedMotion }: { reducedMotion: boolean }) {
  const cageRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!cageRef.current || reducedMotion) return;
    cageRef.current.rotation.y += delta * 0.18;
    cageRef.current.rotation.x += delta * 0.08;
  });

  return (
    <group>
      {/* Core blue sphere */}
      <mesh>
        <sphereGeometry args={[0.72, 36, 36]} />
        <meshStandardMaterial
          color="#1F43D1"
          emissive="#1F43D1"
          emissiveIntensity={0.55}
          roughness={0.35}
          metalness={0.2}
        />
      </mesh>

      {/* Wireframe icosahedron cage */}
      <mesh ref={cageRef}>
        <icosahedronGeometry args={[1.08, 1]} />
        <meshBasicMaterial
          color="#4F76FF"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Small amber sphere on the core */}
      <mesh position={[0, 0.5, 0.52]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial
          color="#F2A93B"
          emissive="#F2A93B"
          emissiveIntensity={0.45}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

function OrbitRing({
  orbit,
  isHighlighted,
  reducedMotion,
  onProjectLabel,
  onHoverLayer,
  onSelectLayer,
}: {
  orbit: OrbitConfig;
  isHighlighted: boolean;
  reducedMotion: boolean;
  onProjectLabel: (id: OrbitLayerId, x: number, y: number, visible: boolean) => void;
  onHoverLayer: (layer: OrbitLayerId | null) => void;
  onSelectLayer: (layer: OrbitLayerId) => void;
}) {
  const planetGroupRef = useRef<THREE.Group>(null);
  const planetMeshRef = useRef<THREE.Mesh>(null);
  const ringMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const activeColor = useMemo(() => new THREE.Color(orbit.dotColor), [orbit.dotColor]);
  const baseRingColor = useMemo(() => new THREE.Color("#4B6190"), []);
  const scaleVec = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const projected = useMemo(() => new THREE.Vector3(), []);
  const elapsedRef = useRef(0);

  useFrame((state, delta) => {
    if (!reducedMotion) {
      elapsedRef.current += delta;
    }

    if (planetGroupRef.current) {
      planetGroupRef.current.rotation.z =
        orbit.phase + elapsedRef.current * orbit.speed3d;
    }

    const targetScale = isHighlighted ? 1.32 : 1;
    scaleVec.set(targetScale, targetScale, targetScale);
    if (planetMeshRef.current) {
      planetMeshRef.current.scale.lerp(scaleVec, 0.14);
      planetMeshRef.current.getWorldPosition(worldPos);
      projected.copy(worldPos).project(state.camera);

      const x = (projected.x * 0.5 + 0.5) * state.size.width;
      const y = (-projected.y * 0.5 + 0.5) * state.size.height;
      const clampedX = Math.max(8, Math.min(state.size.width - 104, x + 14));
      const clampedY = Math.max(8, Math.min(state.size.height - 34, y - 14));
      onProjectLabel(orbit.id, clampedX, clampedY, projected.z < 1);
    }

    if (ringMatRef.current) {
      ringMatRef.current.color.lerp(
        isHighlighted ? activeColor : baseRingColor,
        0.12
      );
      ringMatRef.current.emissive.lerp(
        isHighlighted ? activeColor : baseRingColor,
        0.12
      );
      ringMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        ringMatRef.current.emissiveIntensity,
        isHighlighted ? 0.65 : 0.06,
        0.12
      );
      ringMatRef.current.opacity = THREE.MathUtils.lerp(
        ringMatRef.current.opacity,
        isHighlighted ? 1 : 0.85,
        0.12
      );
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
      document.body.style.cursor = "pointer";
      onHoverLayer(orbit.id);
    }
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "auto";
    onHoverLayer(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelectLayer(orbit.id);
  };

  return (
    <group rotation={[Math.PI / 2 + orbit.tilt, 0, 0]}>
      <mesh>
        <torusGeometry args={[orbit.orbitRadius3d, 0.014, 16, 128]} />
        <meshStandardMaterial
          ref={ringMatRef}
          color="#4B6190"
          emissive="#4B6190"
          emissiveIntensity={0.06}
          transparent
          opacity={0.85}
          roughness={0.4}
        />
      </mesh>

      <group ref={planetGroupRef} rotation={[0, 0, orbit.phase]}>
        <group position={[orbit.orbitRadius3d, 0, 0]}>
          {/* Generous invisible hit area for pointer and tap */}
          <mesh
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
            onClick={handleClick}
          >
            <sphereGeometry args={[0.45, 12, 12]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>

          <mesh ref={planetMeshRef}>
            <sphereGeometry args={[orbit.planetSize, 24, 24]} />
            <meshStandardMaterial
              color={orbit.dotColor}
              emissive={orbit.dotColor}
              emissiveIntensity={isHighlighted ? 0.85 : 0.35}
              roughness={0.25}
              metalness={0.15}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function OrbitScene({
  highlightedLayer,
  scrollProgress,
  reducedMotion,
  pointerRef,
  onProjectLabel,
  onHoverLayer,
  onSelectLayer,
}: OrbitCanvasProps) {
  const rootGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const aspect = state.size.width / Math.max(1, state.size.height);
    const halfFovRad = (20 * Math.PI) / 180;
    const baseZ = Math.max(
      10.5,
      5.0 / (Math.tan(halfFovRad) * Math.min(aspect, 1.4))
    );
    const targetZ = reducedMotion ? baseZ : baseZ - scrollProgress * 1.4;

    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      0.08
    );
    state.camera.position.x = 0;
    state.camera.position.y = 0;
    state.camera.lookAt(0, 0, 0);

    if (rootGroupRef.current) {
      const targetRotY = reducedMotion ? 0 : pointerRef.current.x * 0.5;
      const targetRotX = reducedMotion
        ? 0.4
        : 0.4 + pointerRef.current.y * 0.25;

      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        targetRotY,
        0.06
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        0.06
      );
    }
  });

  return (
    <>
      <ambientLight color="#8FA3C2" intensity={0.7} />
      <pointLight position={[4, 6, 7]} color="#FFFFFF" intensity={1.5} />
      <pointLight
        position={[0, 0, 0]}
        color="#F2A93B"
        intensity={1.6}
        distance={14}
      />

      <Starfield />

      <group ref={rootGroupRef} rotation={[0.4, 0, 0]}>
        <CoreSphere reducedMotion={reducedMotion} />
        {siteContent.hero.orbits.map((orbit) => (
          <OrbitRing
            key={orbit.id}
            orbit={orbit}
            isHighlighted={highlightedLayer === orbit.id}
            reducedMotion={reducedMotion}
            onProjectLabel={onProjectLabel}
            onHoverLayer={onHoverLayer}
            onSelectLayer={onSelectLayer}
          />
        ))}
      </group>
    </>
  );
}

export default function OrbitCanvas(props: OrbitCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 12], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={() => props.onHoverLayer(null)}
      className="w-full h-full"
    >
      <OrbitScene {...props} />
    </Canvas>
  );
}
