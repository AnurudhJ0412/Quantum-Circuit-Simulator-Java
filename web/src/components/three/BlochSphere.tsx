import React, { useMemo, useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { useQuantumLab } from '../../context/QuantumLabContext';

const RADIUS = 1.45;

function createCirclePoints(
  segments: number,
  radius: number,
  plane: 'xy' | 'xz' | 'yz',
  offset = 0
): [number, number, number][] {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    const c = Math.cos(theta) * radius;
    const s = Math.sin(theta) * radius;
    if (plane === 'xz') pts.push([c, offset, s]);
    else if (plane === 'xy') pts.push([c, s, offset]);
    else pts.push([offset, c, s]);
  }
  return pts;
}

export const BlochSphere: React.FC = () => {
  const { simulator, reducedMotion, collapseFlash, isSimulatorMode } = useQuantumLab();
  const groupRef = useRef<THREE.Group>(null);
  const arrowGroupRef = useRef<THREE.Group>(null);
  const tipGlowRef = useRef<THREE.Mesh>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);

  const [flashIntensity, setFlashIntensity] = useState(0);
  const currentDir = useRef(new THREE.Vector3(0, 1, 0));
  const targetDir = useRef(new THREE.Vector3(0, 1, 0));

  useEffect(() => {
    if (collapseFlash > 0) {
      setFlashIntensity(1);
    }
  }, [collapseFlash]);

  const wireframeRings = useMemo(() => {
    const latAngles = [-Math.PI / 3, -Math.PI / 6, 0, Math.PI / 6, Math.PI / 3];
    const latitudes = latAngles.map((angle) => {
      const r = Math.cos(angle) * RADIUS;
      const y = Math.sin(angle) * RADIUS;
      return { pts: createCirclePoints(64, r, 'xz', y), isEquator: angle === 0 };
    });

    const longitudes = [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4].map((rotY) => ({
      pts: createCirclePoints(64, RADIUS, 'xy', 0),
      rotY,
    }));

    return { latitudes, longitudes };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Gentle ambient sphere rotation when not in reduced motion
    if (groupRef.current && !reducedMotion && !isSimulatorMode) {
      groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.15;
    } else if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, delta * 3);
    }

    // Determine target Bloch vector
    if (isSimulatorMode) {
      // Map Bloch (x, y, z) -> Three.js (x, z, -y) so |0⟩ is +Y, |1⟩ is -Y, |+⟩ is +X
      const { x, y, z } = simulator.bloch;
      targetDir.current.set(x, z, -y);
      if (targetDir.current.lengthSq() < 1e-6) {
        targetDir.current.set(0, 1, 0);
      } else {
        targetDir.current.normalize();
      }
    } else if (reducedMotion) {
      // Static tilted superposition vector
      targetDir.current.set(0.65, 0.55, 0.52).normalize();
    } else {
      // Smooth precession around the Bloch sphere
      const polar = Math.PI * 0.34 + Math.sin(t * 0.45) * 0.18;
      const azimuth = t * 0.65;
      targetDir.current.set(
        Math.sin(polar) * Math.cos(azimuth),
        Math.cos(polar),
        Math.sin(polar) * Math.sin(azimuth)
      );
    }

    const lerpSpeed = reducedMotion ? 10 : 6;
    currentDir.current.lerp(targetDir.current, Math.min(1, delta * lerpSpeed)).normalize();

    if (arrowGroupRef.current) {
      const up = new THREE.Vector3(0, 1, 0);
      arrowGroupRef.current.quaternion.setFromUnitVectors(up, currentDir.current);
    }

    if (tipGlowRef.current) {
      const baseScale = 1 + Math.sin(t * 4) * 0.12 + flashIntensity * 0.9;
      tipGlowRef.current.scale.setScalar(reducedMotion ? 1 : baseScale);
    }

    // Collapse pulse ring animation
    if (flashIntensity > 0.005) {
      const nextFlash = Math.max(0, flashIntensity - delta * 2.4);
      setFlashIntensity(nextFlash);
      if (pulseRingRef.current) {
        const s = 1 + (1 - nextFlash) * 1.15;
        pulseRingRef.current.scale.setScalar(s);
        const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = nextFlash * 0.75;
      }
    } else if (pulseRingRef.current) {
      const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0;
    }
  });

  const labelClass =
    'px-1.5 py-0.5 rounded text-[11px] font-mono font-semibold tracking-tight select-none pointer-events-none bg-[#05070f]/80 border border-white/15 backdrop-blur-sm';

  return (
    <group ref={groupRef}>
      {/* Semi-transparent glass Bloch sphere shell */}
      <mesh>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshPhysicalMaterial
          color="#0a1628"
          transparent
          opacity={0.22}
          roughness={0.15}
          metalness={0.1}
          transmission={0.35}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle inner core glow */}
      <mesh>
        <sphereGeometry args={[0.1, 24, 24]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.6} />
      </mesh>

      {/* Latitude rings */}
      {wireframeRings.latitudes.map((lat, idx) => (
        <Line
          key={`lat-${idx}`}
          points={lat.pts}
          color={lat.isEquator ? '#00f0ff' : '#38bdf8'}
          transparent
          opacity={lat.isEquator ? 0.38 : 0.14}
          lineWidth={lat.isEquator ? 1.2 : 0.8}
        />
      ))}

      {/* Longitude rings */}
      {wireframeRings.longitudes.map((lon, idx) => (
        <group key={`lon-${idx}`} rotation={[0, lon.rotY, 0]}>
          <Line points={lon.pts} color="#8b5cf6" transparent opacity={0.16} lineWidth={0.8} />
        </group>
      ))}

      {/* Principal Axes */}
      <Line
        points={[
          [0, -RADIUS * 1.15, 0],
          [0, RADIUS * 1.15, 0],
        ]}
        color="#00f0ff"
        transparent
        opacity={0.3}
        lineWidth={1}
      />
      <Line
        points={[
          [-RADIUS * 1.15, 0, 0],
          [RADIUS * 1.15, 0, 0],
        ]}
        color="#8b5cf6"
        transparent
        opacity={0.25}
        lineWidth={1}
      />
      <Line
        points={[
          [0, 0, -RADIUS * 1.15],
          [0, 0, RADIUS * 1.15],
        ]}
        color="#64748b"
        transparent
        opacity={0.2}
        lineWidth={1}
      />

      {/* Axis State Labels */}
      <Html position={[0, RADIUS + 0.25, 0]} center distanceFactor={8}>
        <div className={`${labelClass} text-[#00f0ff] border-[#00f0ff]/40`}>|0⟩</div>
      </Html>
      <Html position={[0, -RADIUS - 0.25, 0]} center distanceFactor={8}>
        <div className={`${labelClass} text-[#8b5cf6] border-[#8b5cf6]/40`}>|1⟩</div>
      </Html>
      <Html position={[RADIUS + 0.28, 0, 0]} center distanceFactor={8}>
        <div className={`${labelClass} text-cyan-200 border-cyan-400/30`}>|+⟩</div>
      </Html>
      <Html position={[-RADIUS - 0.28, 0, 0]} center distanceFactor={8}>
        <div className={`${labelClass} text-violet-200 border-violet-400/30`}>|-⟩</div>
      </Html>

      {/* Animated State Vector Arrow */}
      <group ref={arrowGroupRef}>
        {/* Shaft */}
        <mesh position={[0, (RADIUS * 0.88) / 2, 0]}>
          <cylinderGeometry args={[0.022, 0.022, RADIUS * 0.88, 16]} />
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#00f0ff"
            emissiveIntensity={1.6}
            roughness={0.2}
          />
        </mesh>
        {/* Cone Tip */}
        <mesh position={[0, RADIUS * 0.92, 0]}>
          <coneGeometry args={[0.07, 0.2, 20]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#00f0ff"
            emissiveIntensity={2}
            roughness={0.1}
          />
        </mesh>
        {/* Glowing Tip Halo */}
        <mesh ref={tipGlowRef} position={[0, RADIUS * 0.98, 0]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.45} />
        </mesh>
      </group>

      {/* Collapse Flash Ring */}
      <mesh ref={pulseRingRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[RADIUS * 0.96, RADIUS * 1.04, 64]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};
