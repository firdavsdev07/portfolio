import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const loadingSteps = [
  "Initializing Cosmic Core...",
  "Aligning Planet Orbits...",
  "Calibrating Solar Fields...",
  "Stretching Space Horizon...",
  "Liftoff Successful."
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        const diff = Math.floor(Math.random() * 12) + 4;
        return Math.min(prev + diff, 100);
      });
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (progress < 25) setStepIndex(0);
    else if (progress < 50) setStepIndex(1);
    else if (progress < 75) setStepIndex(2);
    else if (progress < 95) setStepIndex(3);
    else setStepIndex(4);
  }, [progress]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#09090b] select-none"
    >
      <div className="relative flex flex-col items-center">
        {/* Glowing mini solar orb */}
        <div className="relative w-16 h-16 mb-8 flex items-center justify-center">
          <motion.div
            animate={{
              scale: [1, 1.12, 1],
              boxShadow: [
                "0 0 20px rgba(249, 115, 22, 0.25)",
                "0 0 40px rgba(249, 115, 22, 0.55)",
                "0 0 20px rgba(249, 115, 22, 0.25)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-amber-500"
          />
          {/* Orbiting planet in loader */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border border-orange-500/15 rounded-full absolute flex items-start justify-center"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400 -mt-1.25" />
          </motion.div>
        </div>

        {/* Percentage Counter */}
        <span className="text-3xl font-extrabold tracking-tight text-white mb-2 font-mono">
          {progress}%
        </span>

        {/* Loading Step Info */}
        <div className="h-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={stepIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="text-[10px] text-orange-400 font-mono tracking-widest uppercase text-center"
            >
              {loadingSteps[stepIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="w-40 h-1 bg-white/[0.04] border border-white/[0.02] rounded-full overflow-hidden mt-6">
          <div 
            className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
