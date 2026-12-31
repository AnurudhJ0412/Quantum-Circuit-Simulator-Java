import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useQuantumLab } from '../../context/QuantumLabContext';

const PARTICLE_COUNT = 160;
const MAX_CONNECTION_DIST = 2.15;

export const EntanglementParticles: React.FC = () => {
  const { reducedMotion } = useQuantumLab();
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouseTarget = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseTarget.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTarget.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const { basePositions, velocities, colors, linePositions, lineColors } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);

    const cyan = new THREE.Color('#00f0ff');
    const violet = new THREE.Color('#8b5cf6');

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Distribute in a wide shell around the Bloch sphere (radius 2.4 to 8.5)
      const radius = 2.4 + Math.random() * 6.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = radius * Math.cos(phi);

      vel[i * 3] = (Math.random() - 0.5) * 0.12;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.12;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.12;

      const c = Math.random() > 0.45 ? cyan : violet;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    // Pre-allocate max possible segments
    const maxSegments = 450;
    const lPos = new Float32Array(maxSegments * 6);
    const lCol = new Float32Array(maxSegments * 6);

    return {
      basePositions: pos,
      velocities: vel,
      colors: col,
      linePositions: lPos,
      lineColors: lCol,
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const speedFactor = reducedMotion ? 0.08 : 1;

    // Mouse parallax on entire entanglement cloud
    if (groupRef.current) {
      const targetRotX = reducedMotion ? 0 : mouseTarget.current.y * 0.08;
      const targetRotY = reducedMotion ? 0 : mouseTarget.current.x * 0.12 + t * 0.025;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        delta * 2.5
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        delta * 2.5
      );
    }

    if (!pointsRef.current || !linesRef.current) return;

    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      arr[ix] += velocities[ix] * delta * speedFactor;
      arr[ix + 1] += velocities[ix + 1] * delta * speedFactor;
      arr[ix + 2] += velocities[ix + 2] * delta * speedFactor;

      // Soft boundary wrap
      const distSq = arr[ix] * arr[ix] + arr[ix + 1] * arr[ix + 1] + arr[ix + 2] * arr[ix + 2];
      if (distSq > 75 || distSq < 4.5) {
        velocities[ix] *= -1;
        velocities[ix + 1] *= -1;
        velocities[ix + 2] *= -1;
      }
    }
    posAttr.needsUpdate = true;

    // Rebuild entanglement threads between nearby particles
    let segIdx = 0;
    const maxSegs = 450;
    const maxDistSq = MAX_CONNECTION_DIST * MAX_CONNECTION_DIST;

    for (let i = 0; i < PARTICLE_COUNT && segIdx < maxSegs; i++) {
      const ix = i * 3;
      for (let j = i + 1; j < PARTICLE_COUNT && segIdx < maxSegs; j++) {
        const jx = j * 3;
        const dx = arr[ix] - arr[jx];
        const dy = arr[ix + 1] - arr[jx + 1];
        const dz = arr[ix + 2] - arr[jx + 2];
        const d2 = dx * dx + dy * dy + dz * dz;

        if (d2 < maxDistSq) {
          const base = segIdx * 6;
          linePositions[base] = arr[ix];
          linePositions[base + 1] = arr[ix + 1];
          linePositions[base + 2] = arr[ix + 2];
          linePositions[base + 3] = arr[jx];
          linePositions[base + 4] = arr[jx + 1];
          linePositions[base + 5] = arr[jx + 2];

          const fade = 1 - Math.sqrt(d2) / MAX_CONNECTION_DIST;
          lineColors[base] = colors[ix] * fade;
          lineColors[base + 1] = colors[ix + 1] * fade;
          lineColors[base + 2] = colors[ix + 2] * fade;
          lineColors[base + 3] = colors[jx] * fade;
          lineColors[base + 4] = colors[jx + 1] * fade;
          lineColors[base + 5] = colors[jx + 2] * fade;

          segIdx++;
        }
      }
    }

    const lineGeo = linesRef.current.geometry;
    lineGeo.setDrawRange(0, segIdx * 2);
    (lineGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (lineGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={PARTICLE_COUNT}
            array={basePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={PARTICLE_COUNT}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={450 * 2}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={450 * 2}
            array={lineColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.32}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
};
