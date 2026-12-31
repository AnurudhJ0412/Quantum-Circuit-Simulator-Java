import React from 'react';
import { motion } from 'framer-motion';
import { useQuantumLab } from '../../context/QuantumLabContext';

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children, className = '' }) => {
  const { reducedMotion } = useQuantumLab();

  if (reducedMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div style={{ perspective: '1200px' }} className="w-full">
      <motion.div
        initial={{ opacity: 0, z: -90, rotateY: 4, y: 16 }}
        animate={{ opacity: 1, z: 0, rotateY: 0, y: 0 }}
        exit={{ opacity: 0, z: 60, rotateY: -4, y: -12 }}
        transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
};
