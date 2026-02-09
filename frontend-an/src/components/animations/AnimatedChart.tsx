import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface AnimatedChartContainerProps {
  children: ReactNode;
  className?: string;
}

export function AnimatedChartContainer({ children, className }: AnimatedChartContainerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.6,
        delay: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedBarProps {
  height: number;
  color: string;
  delay: number;
}

export function AnimatedBar({ height, color, delay }: AnimatedBarProps) {
  return (
    <motion.rect
      initial={{ height: 0, y: height }}
      animate={{ height, y: 0 }}
      transition={{
        duration: 0.8,
        delay: delay * 0.1 + 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      fill={color}
      rx={4}
    />
  );
}
