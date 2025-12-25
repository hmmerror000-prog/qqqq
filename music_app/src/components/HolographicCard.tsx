import { type HTMLMotionProps, motion } from 'framer-motion';
import React from 'react';
import { twMerge } from 'tailwind-merge';

interface HolographicCardProps extends HTMLMotionProps<"div"> {
    children?: React.ReactNode;
}

export const HolographicCard: React.FC<HolographicCardProps> = ({ children, className, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={twMerge(
        "bg-white/70 backdrop-blur-xl rounded-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 relative overflow-hidden ring-1 ring-white/50",
        className
      )}
      {...props}
    >
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/50 to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
