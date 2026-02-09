import { motion } from 'framer-motion';

interface PulseRingProps {
  color?: string;
  size?: number;
  className?: string;
}

export function PulseRing({ 
  color = 'bg-green-500', 
  size = 8,
  className 
}: PulseRingProps) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <motion.div
        className={`absolute inset-0 rounded-full ${color}`}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <div className={`absolute inset-0 rounded-full ${color}`} />
    </div>
  );
}
