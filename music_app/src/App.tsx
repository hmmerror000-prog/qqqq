import { MusicPlayer } from './components/MusicPlayer';
import { MagicButton } from './components/MagicButton';
import { Waves } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Mesh/Gradient Blob */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-300/20 rounded-full blur-[120px] pointer-events-none mix-blend-multiply animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-cyan-300/20 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />
      
      <header className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-gray-800">
          <div className="w-10 h-10 rounded-xl bg-ai-gradient flex items-center justify-center text-white shadow-lg shadow-blue-200/50">
            <Waves className="w-6 h-6" />
          </div>
          <span className="hidden sm:inline">Aura<span className="text-transparent bg-clip-text bg-ai-gradient">Music</span></span>
        </div>
        <button className="text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors">
           Library
        </button>
      </header>

      <main className="z-10 flex flex-col items-center gap-8 w-full max-w-md mt-12 sm:mt-0">
        <div className="text-center space-y-2">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
             Listen to the <span className="text-ai-gradient">Future</span>
          </h1>
          <p className="text-gray-500 text-lg">AI-generated soundscapes tailored to your mood.</p>
        </div>
        
        <MusicPlayer />
        
        <MagicButton className="w-full justify-center py-4 text-lg shadow-2xl shadow-purple-200/60 hover:shadow-purple-300/80">
           Generate New Track
        </MagicButton>
      </main>
    </div>
  )
}

export default App