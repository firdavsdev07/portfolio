import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { personalInfo, projects } from "../data/personalData";
import GlowCard from "../components/GlowCard";

const Portfolio = () => {
  const [active, setActive] = useState(0);
  const [imgErr, setImgErr] = useState(false);

  const nextSlide = () => {
    setImgErr(false);
    setActive((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setImgErr(false);
    setActive((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const current = projects[active];

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mb-12"
        >
          <p className="text-xs text-orange-400 font-mono uppercase tracking-widest font-semibold mb-3">
            Selected Works
          </p>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Projects Portfolio
          </h1>
          <p className="text-slate-400 mt-4 text-base leading-relaxed font-light">
            Production web applications built end-to-end — from database architecture and API design to frontend deployment.
          </p>
        </motion.div>

        {/* Project Slider Container */}
        <div className="relative mt-8">
          <GlowCard className="p-6 md:p-10 min-h-[460px]" delay={0.1}>
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-stretch w-full h-full">
              
              {/* Left side - Visual Preview */}
              <div className="relative aspect-video lg:aspect-auto w-full h-full min-h-[240px] lg:min-h-[340px] rounded-2xl overflow-hidden border border-white/[0.03] bg-white/[0.005]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full"
                  >
                    {current.image && !imgErr ? (
                      <img
                        src={current.image}
                        alt={current.title}
                        onError={() => setImgErr(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-white/[0.01]">
                        <span className="text-6xl font-black text-slate-800 select-none">
                          {current.title[0]}
                        </span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Right side - Dynamic Details */}
              <div className="flex flex-col justify-between h-full pt-2 lg:pt-0">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] text-orange-400 font-mono tracking-widest uppercase">
                      Project {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>
                  
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-white text-2xl md:text-3xl font-black tracking-tight mb-4">
                        {current.title}
                      </h3>
                      <p className="text-slate-400 text-sm md:text-base leading-relaxed font-light">
                        {current.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div>
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mt-8">
                    {current.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1.5 rounded-xl bg-white/[0.02] border border-white/[0.04] text-[10px] text-slate-400 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Footer buttons & Navigation controls */}
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/[0.03]">
                    <div className="flex items-center gap-4">
                      {current.url && (
                        <a
                          href={current.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-slate-400 hover:text-white text-xs font-mono transition-colors"
                        >
                          <ArrowUpRight size={13} />
                          Live site
                        </a>
                      )}
                      {current.github && (
                        <a
                          href={current.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-slate-500 hover:text-white text-xs font-mono transition-colors"
                        >
                          <Github size={13} />
                          Source
                        </a>
                      )}
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={prevSlide}
                        className="w-10 h-10 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:border-white/10 text-slate-400 hover:text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer focus:outline-none"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        onClick={nextSlide}
                        className="w-10 h-10 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:border-white/10 text-slate-400 hover:text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer focus:outline-none"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </GlowCard>
        </div>
      </div>
    </>
  );
};

export default Portfolio;
