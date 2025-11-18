import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box, Torus } from '@react-three/drei';
import * as THREE from 'three';

function FloatingObject({ position, type, color, speed = 1 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;

      // Slow rotation
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.01 * speed;
    }
  });

  const material = (
    <meshStandardMaterial
      color={color}
      roughness={0.2}
      metalness={0.9}
      envMapIntensity={1}
      transparent
      opacity={0.8}
    />
  );

  const commonProps = {
    ref: meshRef,
    position,
    castShadow: true
  };

  switch (type) {
    case 'sphere':
      return (
        <Sphere args={[0.5, 32, 32]} {...commonProps}>
          {material}
        </Sphere>
      );

    case 'torus':
      return (
        <Torus args={[0.4, 0.15, 16, 100]} {...commonProps}>
          {material}
        </Torus>
      );

    case 'box':
    default:
      return (
        <Box args={[0.6, 0.6, 0.6]} {...commonProps}>
          {material}
        </Box>
      );
  }
}

function FloatingObjects() {
  const objects = [
    { position: [-3, 2, -5], type: 'sphere', color: '#667eea', speed: 0.8 },
    { position: [3, -1, -3], type: 'box', color: '#764ba2', speed: 1.2 },
    { position: [-2, -2, -8], type: 'torus', color: '#f093fb', speed: 1.0 },
    { position: [4, 2, -6], type: 'sphere', color: '#4facfe', speed: 0.9 },
    { position: [0, 3, -10], type: 'box', color: '#00f2fe', speed: 1.1 },
  ];

  return (
    <>
      {objects.map((obj, index) => (
        <FloatingObject key={index} {...obj} />
      ))}
    </>
  );
}

export default FloatingObjects;
