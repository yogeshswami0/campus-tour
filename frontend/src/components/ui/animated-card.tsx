import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  scale?: boolean;
  rotate?: boolean;
  hover3d?: boolean;
}

export function AnimatedCard({
  children,
  className,
  delay = 0,
  direction = 'up',
  scale = true,
  rotate = false,
  hover3d = true,
}: AnimatedCardProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const directionVariants = {
    up: { y: 50, opacity: 0 },
    down: { y: -50, opacity: 0 },
    left: { x: -50, opacity: 0 },
    right: { x: 50, opacity: 0 },
  };

  const cardVariants = {
    hidden: directionVariants[direction],
    visible: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.25, 0.25, 0, 1],
      },
    },
  };

  const hoverVariants = hover3d
    ? {
        scale: scale ? 1.02 : 1,
        rotateY: rotate ? 5 : 0,
        rotateX: rotate ? 5 : 0,
        transition: {
          duration: 0.3,
          ease: 'easeOut',
        },
      }
    : {};

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      whileHover={hoverVariants}
      variants={cardVariants}
      className={cn(
        'relative overflow-hidden rounded-xl bg-gradient-to-br from-white/80 to-white/60 backdrop-blur-sm border border-white/20 shadow-xl',
        hover3d && 'transform-gpu perspective-1000',
        className
      )}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {children}
    </motion.div>
  );
}
