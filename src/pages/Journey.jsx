import { useState, useEffect, useRef } from "react";
import RevealCard from "../components/RevealCard";
import { sections } from "../data/sections";
import { motion, AnimatePresence } from "framer-motion";

export default function Journey({ onFinish }) {
  const [currentSection, setCurrentSection] = useState(0);
  const [revealedCount, setRevealedCount] = useState(0);
  const containerRef = useRef(null);

  const section = sections[currentSection];
  const isLastSection = currentSection === sections.length - 1;
  
  const totalItems = section.type === 'text' ? section.cards.length : section.count;
  const progress = (revealedCount / totalItems) * 100;

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentSection]);

  const handleReveal = () => {
    setRevealedCount((prev) => Math.min(prev + 1, totalItems));
  };

  const handleNextSection = () => {
    if (isLastSection) {
      onFinish();
    } else {
      setRevealedCount(0);
      setCurrentSection((prev) => prev + 1);
    }
  };

  return (
    <div className="relative w-full h-screen text-white overflow-hidden font-sans">

      {/* ===== FLOATING HEADER ===== */}
      <div className="absolute top-6 left-0 w-full z-50 flex justify-center px-4">
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-5 py-3 flex items-center gap-4 shadow-xl max-w-full">
           <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-white/70 whitespace-nowrap">
             Ch. {currentSection + 1}
           </span>
           
           {/* Progress Bar */}
           <div className="w-24 md:w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
             <motion.div
               initial={{ width: 0 }}
               animate={{ width: `${progress}%` }}
               transition={{ duration: 0.5, ease: "easeOut" }}
               className="h-full bg-gradient-to-r from-rose-500 to-indigo-500"
             />
           </div>
           
           <span className="text-[10px] md:text-xs font-mono text-white/50">
             {revealedCount}/{totalItems}
           </span>
        </div>
      </div>

      {/* ===== SCROLLABLE CONTENT ===== */}
      <div
        ref={containerRef}
        className="w-full h-full overflow-y-auto overflow-x-hidden pt-32 pb-32 px-4 md:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30, filter: "blur(10px)" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center"
            >
              {/* Title Section */}
              <div className="text-center mb-12 space-y-3 px-2">
                <h1 className="text-3xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-white/60 drop-shadow-lg">
                  {section.title}
                </h1>
                <p className="text-white/60 text-sm md:text-lg font-light tracking-wide">
                  {section.description}
                </p>
              </div>

              {/* Grid System */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center w-full">
                
                {section.type === 'text' 
                  ? section.cards.map((textItem, i) => (
                      <RevealCard
                        key={`${section.id}-text-${i}`}
                        frontTitle={`Note ${i + 1}`}
                        frontEmoji={section.frontEmoji}
                        content={textItem}
                        type="text"
                        onReveal={handleReveal}
                      />
                    ))
                  : Array.from({ length: section.count }).map((_, i) => (
                      <RevealCard
                        key={`${section.id}-img-${i}`}
                        frontTitle={`Memory ${i + 1}`}
                        frontEmoji={section.frontEmoji}
                        content={`/images/${section.folder}/${i + 1}.jpeg`} 
                        type="image"
                        onReveal={handleReveal}
                      />
                    ))
                }
              </div>

              {/* Navigation Button (UPDATED) */}
              <div className="h-32 flex items-center justify-center mt-12">
                <AnimatePresence>
                  {revealedCount >= totalItems && (
                    <motion.button
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleNextSection}
                      className="
                        px-12 py-4
                        bg-gradient-to-r from-red-600 to-rose-600
                        text-white 
                        rounded-full 
                        font-bold text-lg tracking-wide
                        shadow-[0_0_20px_rgba(220,38,38,0.5)]
                        hover:shadow-[0_0_35px_rgba(220,38,38,0.7)]
                        border border-white/20
                        transition-all duration-300
                      "
                    >
                      {isLastSection ? "Finish Journey 🏁" : "Continue ❤️"}
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}