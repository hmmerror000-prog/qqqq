import { type HTMLMotionProps, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import React from 'react';
import { twMerge } from 'tailwind-merge';

interface MagicButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
}

export const MagicButton: React.FC<MagicButtonProps> = ({ children, className, ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={twMerge(
        "bg-ai-gradient text-white px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 shadow-lg shadow-blue-200/50 hover:shadow-xl hover:shadow-blue-300/50 transition-all duration-300 cursor-pointer",
        className
      )}
      {...props}
    >
      <Sparkles className="w-5 h-5 animate-pulse" />
      {children}
    </motion.button>
  );
};
