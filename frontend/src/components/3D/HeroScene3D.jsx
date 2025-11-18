import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Float, MeshDistortMaterial } from '@react-three/drei';
import { Sphere, Torus, Box } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedSphere({ position }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} args={[0.8, 32, 32]} position={position}>
      <MeshDistortMaterial
        color="#667eea"
        attach="material"
        distort={0.3}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
}

function AnimatedTorus({ position }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      meshRef.current.position.y = position[1] + Math.cos(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <Torus ref={meshRef} args={[0.6, 0.2, 16, 100]} position={position}>
      <MeshDistortMaterial
        color="#764ba2"
        attach="material"
        distort={0.2}
        speed={1.5}
        roughness={0.1}
        metalness={0.9}
      />
    </Torus>
  );
}

function AnimatedBox({ position }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.7) * 0.25;
    }
  });

  return (
    <Box ref={meshRef} args={[0.7, 0.7, 0.7]} position={position}>
      <MeshDistortMaterial
        color="#f093fb"
        attach="material"
        distort={0.4}
        speed={2.5}
        roughness={0.15}
        metalness={0.85}
      />
    </Box>
  );
}

function HeroScene3D() {
  return (
    <>
      {/* Animated 3D Objects */}
      <AnimatedSphere position={[-2, 0, -3]} />
      <AnimatedTorus position={[2, 0.5, -4]} />
      <AnimatedBox position={[0, -1, -5]} />

      {/* Additional floating objects */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere args={[0.3, 16, 16]} position={[-3, 2, -6]}>
          <meshStandardMaterial color="#4facfe" metalness={0.9} roughness={0.1} />
        </Sphere>
      </Float>

      <Float speed={2} rotationIntensity={0.8} floatIntensity={0.8}>
        <Box args={[0.4, 0.4, 0.4]} position={[3, -1.5, -7]}>
          <meshStandardMaterial color="#00f2fe" metalness={0.9} roughness={0.1} />
        </Box>
      </Float>

      {/* Particles/Stars effect */}
      <Stars />
    </>
  );
}

function Stars() {
  const count = 500;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 50;
  }

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#ffffff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default HeroScene3D;
