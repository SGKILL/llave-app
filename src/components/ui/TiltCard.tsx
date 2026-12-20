'use client';

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  max?: number;
};

/** Tarjeta con inclinación sutil siguiendo el puntero (solo transform). */
export function TiltCard({ children, className, max = 3.5 }: TiltCardProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), {
    stiffness: 210,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), {
    stiffness: 210,
    damping: 22,
  });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={
        reduce
          ? undefined
          : (event) => {
              const rect = ref.current?.getBoundingClientRect();
              if (!rect) return;
              px.set((event.clientX - rect.left) / rect.width - 0.5);
              py.set((event.clientY - rect.top) / rect.height - 0.5);
            }
      }
      onPointerLeave={
        reduce
          ? undefined
          : () => {
              px.set(0);
              py.set(0);
            }
      }
    >
      {children}
    </motion.div>
  );
}
