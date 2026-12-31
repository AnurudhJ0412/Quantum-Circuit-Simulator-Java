import React from 'react';
import { Canvas } from '@react-three/fiber';
import { useLocation } from 'react-router-dom';
import { BlochSphere } from './BlochSphere';
import { EntanglementParticles } from './EntanglementParticles';
import { CameraRig } from './CameraRig';

export const QuantumLabCanvas: React.FC = () => {
  const location = useLocation();

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.35, 5.1], fov: 48, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#05070f']} />
        <fog attach="fog" args={['#05070f', 6.5, 18]} />

        <ambientLight intensity={0.45} />
        <pointLight position={[4, 5, 4]} intensity={1.4} color="#00f0ff" />
        <pointLight position={[-4, -3, -3]} intensity={1.1} color="#8b5cf6" />

        <CameraRig pathname={location.pathname} />
        <BlochSphere />
        <EntanglementParticles />
      </Canvas>

      {/* Subtle radial vignette scrim for high UI text contrast */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(5,7,15,0.08) 0%, rgba(5,7,15,0.58) 75%, rgba(5,7,15,0.85) 100%)',
        }}
      />
    </div>
  );
};
