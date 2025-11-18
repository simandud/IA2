import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  PerspectiveCamera,
  Environment,
  ContactShadows,
  Html,
  useProgress
} from '@react-three/drei';
import Product3DModel from './Product3DModel';

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-white text-center">
        <div className="loading-spinner mx-auto mb-4"></div>
        <p>Loading 3D Model... {progress.toFixed(0)}%</p>
      </div>
    </Html>
  );
}

function ProductViewer3D({ product, className = '' }) {
  const [autoRotate, setAutoRotate] = useState(true);

  // Determine 3D shape based on product category
  const getShape = (category) => {
    const shapes = {
      miniatures: 'sphere',
      prototypes: 'box',
      art: 'torus',
      functional: 'box',
      jewelry: 'torus',
      other: 'cone'
    };
    return shapes[category] || 'box';
  };

  const getColor = (category) => {
    const colors = {
      miniatures: '#ff6b6b',
      prototypes: '#4ecdc4',
      art: '#45b7d1',
      functional: '#96ceb4',
      jewelry: '#ffeaa7',
      other: '#dfe6e9'
    };
    return colors[category] || '#0ea5e9';
  };

  return (
    <div className={`relative ${className}`}>
      <Canvas shadows camera={{ position: [0, 0, 5], fov: 50 }}>
        <Suspense fallback={<Loader />}>
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
          <pointLight position={[-10, -10, -5]} intensity={0.3} />

          {/* Environment */}
          <Environment preset="studio" />

          {/* Product */}
          <Product3DModel
            type={getShape(product?.category)}
            color={getColor(product?.category)}
            autoRotate={autoRotate}
            scale={1.5}
          />

          {/* Ground shadow */}
          <ContactShadows
            position={[0, -2, 0]}
            opacity={0.5}
            scale={10}
            blur={2}
            far={4}
          />

          {/* Controls */}
          <OrbitControls
            autoRotate={autoRotate}
            autoRotateSpeed={2}
            enablePan={false}
            minDistance={3}
            maxDistance={8}
          />
        </Suspense>
      </Canvas>

      {/* Controls overlay */}
      <div className="absolute bottom-4 right-4 flex gap-2">
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className="glass-effect px-4 py-2 rounded-lg text-white text-sm hover:bg-white/10 transition-colors"
        >
          {autoRotate ? '⏸ Pause' : '▶ Rotate'}
        </button>
      </div>

      {/* Info overlay */}
      {product && (
        <div className="absolute top-4 left-4 glass-effect px-4 py-3 rounded-lg max-w-xs">
          <h3 className="text-white font-semibold mb-1">{product.name}</h3>
          <p className="text-gray-300 text-sm">
            {product.category} • {product.specifications?.material || 'PLA'}
          </p>
        </div>
      )}
    </div>
  );
}

export default ProductViewer3D;
