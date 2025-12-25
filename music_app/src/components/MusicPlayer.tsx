import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Heart } from 'lucide-react';
import { useState } from 'react';
import { HolographicCard } from './HolographicCard';
import { motion } from 'framer-motion';

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress] = useState(30);

  return (
    <HolographicCard className="w-full max-w-md mx-auto flex flex-col justify-between">
       {/* Album Art Area */}
       <div className="w-full aspect-square rounded-2xl bg-gray-50 mb-8 relative shadow-inner overflow-hidden group border border-white/50">
          <div className="absolute inset-0 bg-ai-gradient opacity-20" />
          <motion.div 
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear", repeatType: "loop" }}
            className="absolute inset-[15%] rounded-full border-[1px] border-white/40 bg-gradient-to-tr from-white/40 to-white/10 backdrop-blur-md shadow-2xl flex items-center justify-center"
          >
             <div className="w-1/3 h-1/3 rounded-full bg-white/20 blur-xl" />
          </motion.div>
          
          {/* Floating Particles/Mesh */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay" />
       </div>
       
       {/* Track Info */}
       <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-ai-gradient mb-1">Neon Horizons</h2>
            <p className="text-gray-400 font-medium text-sm tracking-wide">AI GENERATED • 2025</p>
          </div>
          <button className="text-gray-300 hover:text-red-400 transition-colors">
            <Heart className="w-6 h-6" />
          </button>
       </div>
       
       {/* Progress Bar */}
       <div className="w-full mb-10 group cursor-pointer">
          <div className="w-full bg-gray-100/80 rounded-full h-2 relative overflow-hidden">
             <motion.div 
                className="absolute top-0 left-0 h-full bg-ai-gradient rounded-full" 
                layout
                style={{ width: `${progress}%` }}
             />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-400 font-medium">
             <span>1:24</span>
             <span>3:45</span>
          </div>
       </div>
       
       {/* Controls */}
       <div className="flex items-center justify-between px-2">
          <button className="text-gray-400 hover:text-gray-600 transition p-2"><Shuffle className="w-5 h-5" /></button>
          <button className="text-gray-600 hover:text-ai-foreground transition p-2 hover:bg-gray-50 rounded-full"><SkipBack className="w-7 h-7" /></button>
          
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 rounded-full bg-ai-gradient flex items-center justify-center text-white shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all"
          >
             {isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current ml-1" />}
          </motion.button>
          
          <button className="text-gray-600 hover:text-ai-foreground transition p-2 hover:bg-gray-50 rounded-full"><SkipForward className="w-7 h-7" /></button>
          <button className="text-gray-400 hover:text-gray-600 transition p-2"><Repeat className="w-5 h-5" /></button>
       </div>
    </HolographicCard>
  )
}
