"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* Extremely slow — verification in progress */
const ORBIT_SPEED = 0.006;
const DRIFT_SPEED = 0.0018;
const DRIFT_AMP = 0.006;
const ROTATION_SPEED = 0.002;
const STABILIZE_LERP = 0.005;
/* Long-period variation for glow (avoid obvious loops) */
const GLOW_BREATH_PERIOD = 0.18;
const GLOW_BREATH_AMP = 0.006;

/* Inner fragment positions — unresolved data inside capsule */
const FRAGMENT_ORIGINS: [number, number, number][] = [
  [0.08, -0.12, 0.04],
  [-0.1, 0.05, -0.02],
  [0.05, 0.18, 0.06],
  [-0.06, -0.15, 0.03],
  [0.12, 0.02, -0.05],
  [-0.04, 0.1, 0.08],
  [0.02, -0.08, -0.04],
];

/**
 * Layered semi-transparent shell — geometric capsule, not solid.
 * Extremely subtle periodic glow when stabilizing (no obvious loop).
 */
function CapsuleShell({ stability }: { stability: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const outerMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const innerMatRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const s = stability.current;
    groupRef.current.rotation.y = t * ROTATION_SPEED;
    const breath = Math.sin(t * GLOW_BREATH_PERIOD) * GLOW_BREATH_AMP;
    if (outerMatRef.current) {
      outerMatRef.current.opacity = 0.065 + 0.014 * s + breath;
    }
    if (innerMatRef.current) {
      innerMatRef.current.opacity = 0.042 + 0.012 * s + breath * 0.6;
    }
  });

  const capsuleArgs: [number, number, number, number] = [0.34, 0.5, 4, 16];

  return (
    <group ref={groupRef}>
      <mesh>
        <capsuleGeometry args={capsuleArgs} />
        <meshBasicMaterial
          ref={outerMatRef}
          color="#3a4846"
          transparent
          opacity={0.068}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh scale={[0.88, 0.88, 0.88]}>
        <capsuleGeometry args={capsuleArgs} />
        <meshBasicMaterial
          ref={innerMatRef}
          color="#3d504e"
          transparent
          opacity={0.045}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * Faint soft glow from within the capsule; spreads subtly when stabilizing.
 */
function InnerGlow({ stability }: { stability: React.MutableRefObject<number> }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const s = stability.current;
    meshRef.current.position.y = Math.sin(t * DRIFT_SPEED) * 0.012;
    const breath = Math.sin(t * GLOW_BREATH_PERIOD * 0.9) * GLOW_BREATH_AMP;
    if (matRef.current) {
      matRef.current.opacity = 0.044 + 0.022 * s + breath;
    }
    const spread = 1 + 0.07 * s;
    meshRef.current.scale.setScalar(1);
    meshRef.current.scale.set(0.5 * spread, 0.7 * spread, 0.5 * spread);
  });

  return (
    <mesh ref={meshRef} scale={[0.5, 0.7, 0.5]}>
      <sphereGeometry args={[0.4, 20, 14]} />
      <meshBasicMaterial
        ref={matRef}
        color="#4a6460"
        transparent
        opacity={0.048}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Faint soft light spreading from capsule during stabilization moments.
 */
function StabilizationGlow({ stability }: { stability: React.MutableRefObject<number> }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const opacityRef = useRef(0);

  useFrame(() => {
    if (!meshRef.current) return;
    const s = stability.current;
    const targetOpacity = s * 0.022;
    opacityRef.current += (targetOpacity - opacityRef.current) * 0.012;
    const mat = meshRef.current.material as THREE.MeshBasicMaterial;
    if (mat) mat.opacity = opacityRef.current;
  });

  return (
    <mesh ref={meshRef} scale={1.4}>
      <sphereGeometry args={[0.6, 24, 16]} />
      <meshBasicMaterial
        color="#3d5652"
        transparent
        opacity={0}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Floating shards — unresolved data. Near-capsule fragments calm when stabilizing.
 */
function DataFragment({
  index,
  basePos,
  isStable,
  stability,
}: {
  index: number;
  basePos: [number, number, number];
  isStable: boolean;
  stability: React.MutableRefObject<number>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const driftRef = useRef({ x: 0, y: 0, z: 0, rotY: 0, rotZ: 0 });
  const phase = index * 1.4;
  const offset = index * 0.7;
  const dist = Math.hypot(basePos[0], basePos[1], basePos[2]);
  const nearCapsule = Math.max(0, 1 - dist * 2.2);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const s = stability.current;
    let damp = 1 - s;
    damp *= 1 - nearCapsule * s * 0.55;
    damp = Math.max(0.08, damp);

    const driftX =
      Math.sin(t * DRIFT_SPEED + phase) * DRIFT_AMP * damp +
      Math.sin(t * DRIFT_SPEED * 0.6 + offset) * (DRIFT_AMP * 0.5) * damp;
    const driftY =
      Math.cos(t * DRIFT_SPEED * 0.9 + phase * 1.2) * (DRIFT_AMP * 0.7) * damp;
    const driftZ =
      Math.sin(t * DRIFT_SPEED * 0.8 + phase * 0.9) * (DRIFT_AMP * 0.5) * damp;

    const calmLerp = nearCapsule * s * 0.5;
    const lerp = (isStable && s > 0.6 ? 0.008 : 0.018) * (1 - calmLerp * 0.6);
    driftRef.current.x += (driftX - driftRef.current.x) * Math.max(0.006, lerp);
    driftRef.current.y += (driftY - driftRef.current.y) * Math.max(0.006, lerp);
    driftRef.current.z += (driftZ - driftRef.current.z) * Math.max(0.006, lerp);

    meshRef.current.position.x = basePos[0] + driftRef.current.x;
    meshRef.current.position.y = basePos[1] + driftRef.current.y;
    meshRef.current.position.z = basePos[2] + driftRef.current.z;

    const rotY = Math.sin(t * DRIFT_SPEED * 0.5 + phase) * 0.008 * damp;
    const rotZ = Math.cos(t * DRIFT_SPEED * 0.4 + offset) * 0.006 * damp;
    driftRef.current.rotY += (rotY - driftRef.current.rotY) * 0.012;
    driftRef.current.rotZ += (rotZ - driftRef.current.rotZ) * 0.012;
    meshRef.current.rotation.y = driftRef.current.rotY;
    meshRef.current.rotation.z = driftRef.current.rotZ;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[0.045, 0.07, 0.025]} />
      <meshBasicMaterial
        color="#455854"
        transparent
        opacity={0.2}
        depthWrite={false}
      />
    </mesh>
  );
}

function FragmentCluster({
  isStable,
  stability,
}: {
  isStable: boolean;
  stability: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const orbitRef = useRef(0);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const s = stability.current;
    let damp = 1 - s;
    damp = Math.max(0.06, damp);
    const targetOrbit = t * ORBIT_SPEED * damp;
    const lerp = 0.015 * (1 - s * 0.4);
    orbitRef.current += (targetOrbit - orbitRef.current) * Math.max(0.008, lerp);
    groupRef.current.rotation.y = orbitRef.current;
  });

  return (
    <group ref={groupRef}>
      {FRAGMENT_ORIGINS.map((pos, i) => (
        <DataFragment
          key={i}
          index={i}
          basePos={pos}
          isStable={isStable}
          stability={stability}
        />
      ))}
    </group>
  );
}

function StabilityTracker({
  isStable,
  stability,
}: {
  isStable: boolean;
  stability: React.MutableRefObject<number>;
}) {
  useFrame(() => {
    const target = isStable ? 1 : 0;
    stability.current += (target - stability.current) * STABILIZE_LERP;
  });
  return null;
}

/**
 * Transaction capsule: layered shell, inner glow, floating unresolved fragments.
 * Semantic: contained transaction intent undergoing verification.
 */
export default function IntelligenceNode({ isStable = false }: { isStable?: boolean }) {
  const stability = useRef(0);

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    >
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 38 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
          stencil: false,
          depth: true,
        }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <StabilityTracker isStable={isStable} stability={stability} />
        <StabilizationGlow stability={stability} />
        <CapsuleShell stability={stability} />
        <InnerGlow stability={stability} />
        <FragmentCluster isStable={isStable} stability={stability} />
      </Canvas>
    </div>
  );
}
