import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Sphere, Torus, Cone } from '@react-three/drei';
import * as THREE from 'three';

function Product3DModel({
  type = 'box',
  color = '#0ea5e9',
  autoRotate = true,
  scale = 1,
  ...props
}) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Auto-rotate animation
  useFrame((state, delta) => {
    if (meshRef.current && autoRotate) {
      meshRef.current.rotation.y += delta * 0.5;
    }

    // Hover effect
    if (meshRef.current) {
      meshRef.current.scale.lerp(
        new THREE.Vector3(
          hovered ? scale * 1.1 : scale,
          hovered ? scale * 1.1 : scale,
          hovered ? scale * 1.1 : scale
        ),
        0.1
      );
    }
  });

  const commonProps = {
    ref: meshRef,
    onPointerOver: () => setHovered(true),
    onPointerOut: () => setHovered(false),
    castShadow: true,
    receiveShadow: true,
    ...props
  };

  const material = (
    <meshStandardMaterial
      color={hovered ? '#38bdf8' : color}
      roughness={0.3}
      metalness={0.8}
      envMapIntensity={1}
    />
  );

  // Render different shapes based on type
  switch (type) {
    case 'sphere':
      return (
        <Sphere args={[1, 32, 32]} {...commonProps}>
          {material}
        </Sphere>
      );

    case 'torus':
      return (
        <Torus args={[1, 0.4, 16, 100]} {...commonProps}>
          {material}
        </Torus>
      );

    case 'cone':
      return (
        <Cone args={[1, 2, 32]} {...commonProps}>
          {material}
        </Cone>
      );

    case 'box':
    default:
      return (
        <Box args={[1.5, 1.5, 1.5]} {...commonProps}>
          {material}
        </Box>
      );
  }
}

export default Product3DModel;
