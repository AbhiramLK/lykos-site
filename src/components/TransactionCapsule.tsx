"use client"

import { Canvas } from "@react-three/fiber"
import { Float, MeshDistortMaterial } from "@react-three/drei"

function CapsuleCore() {
  return (
    <Float speed={0.6} rotationIntensity={0.3} floatIntensity={0.5}>
      <group>
        {/* Outer shell */}
        <mesh>
          <icosahedronGeometry args={[1.4, 1]} />
          <meshPhysicalMaterial
            transparent
            opacity={0.08}
            roughness={0.1}
            metalness={0.2}
            color="#66fcf1"
          />
        </mesh>

        {/* Inner unstable core */}
        <mesh scale={0.7}>
          <icosahedronGeometry args={[1, 0]} />
          <MeshDistortMaterial
            distort={0.35}
            speed={1.2}
            roughness={0.2}
            color="#66fcf1"
            transparent
            opacity={0.4}
          />
        </mesh>

        {/* Fragment shard */}
        <mesh position={[0.6, 0.3, 0.2]} scale={0.25}>
          <octahedronGeometry />
          <meshStandardMaterial color="#66fcf1" emissive="#66fcf1" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </Float>
  )
}

export default function TransactionCapsule() {
  return (
    <div className="w-[420px] h-[420px] opacity-90">
      <Canvas camera={{ position: [0, 0, 4] }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 3, 3]} intensity={1} />
        <CapsuleCore />
      </Canvas>
    </div>
  )
}