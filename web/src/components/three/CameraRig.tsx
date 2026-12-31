import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useQuantumLab } from '../../context/QuantumLabContext';

interface CameraPreset {
  pos: [number, number, number];
  lookAt: [number, number, number];
}

const ROUTE_CAMERAS: Record<string, CameraPreset> = {
  '/': {
    pos: [0, 0.35, 5.1],
    lookAt: [0, -0.05, 0],
  },
  '/simulator': {
    pos: [-1.85, 0.55, 3.85],
    lookAt: [1.05, -0.05, 0],
  },
  '/architecture': {
    pos: [3.3, 1.05, 4.9],
    lookAt: [0.35, 0.15, 0],
  },
  '/concepts': {
    pos: [-1.1, 2.5, 5.8],
    lookAt: [0, 0, 0],
  },
  '/login': {
    pos: [-2.15, 0.4, 4.1],
    lookAt: [1.15, -0.05, 0],
  },
  '/signup': {
    pos: [-2.15, 0.4, 4.1],
    lookAt: [1.15, -0.05, 0],
  },
};

export const CameraRig: React.FC<{ pathname: string }> = ({ pathname }) => {
  const { camera, size } = useThree();
  const { reducedMotion } = useQuantumLab();

  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetPos = useRef(new THREE.Vector3(0, 0.35, 5.1));
  const targetLook = useRef(new THREE.Vector3(0, -0.05, 0));
  const transitionArc = useRef(0);

  useEffect(() => {
    const preset = ROUTE_CAMERAS[pathname] || ROUTE_CAMERAS['/'];
    const isMobile = size.width < 768;

    // On mobile, keep Bloch sphere centered horizontally so it never clips off-screen
    const centerOnMobile =
      isMobile && (pathname === '/simulator' || pathname === '/login' || pathname === '/signup');
    const px = centerOnMobile ? 0 : preset.pos[0];
    const lx = centerOnMobile ? 0 : preset.lookAt[0];

    targetPos.current.set(px, preset.pos[1], isMobile ? preset.pos[2] + 1.1 : preset.pos[2]);
    targetLook.current.set(lx, preset.lookAt[1], preset.lookAt[2]);
    transitionArc.current = reducedMotion ? 0 : 1;
  }, [pathname, size.width, reducedMotion]);

  useFrame((_, delta) => {
    const speed = reducedMotion ? 8 : 3.2;

    if (transitionArc.current > 0.01) {
      transitionArc.current = Math.max(0, transitionArc.current - delta * 1.6);
    }

    // Subtle curved fly-through arc offset during route transitions
    const arcOffsetY = Math.sin(transitionArc.current * Math.PI) * 0.45;
    const curvedTarget = targetPos.current.clone();
    curvedTarget.y += arcOffsetY;

    camera.position.lerp(curvedTarget, Math.min(1, delta * speed));
    currentLookAt.current.lerp(targetLook.current, Math.min(1, delta * speed));
    camera.lookAt(currentLookAt.current);
  });

  return null;
};
