import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RevealCard from "../components/RevealCard";
import { deepSections } from "../data/deepSections";

export default function DeepConnection({ onFinish }) {
  const [currentSection, setCurrentSection] = useState(0);
  const [revealed, setRevealed] = useState(0);
  const containerRef = useRef(null);

  const section = deepSections[currentSection];
  const totalSections = deepSections.length;

  // ✅ SCROLL RESET
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentSection]);

  const handleReveal = () => {
    setRevealed((prev) => Math.min(prev + 1, section.cards.length));
  };

  const handleNext = () => {
    if (currentSection === totalSections - 1) {
      onFinish();
    } else {
      setCurrentSection((prev) => prev + 1);
      setRevealed(0);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="relative w-full h-screen text-white font-sans overflow-hidden">
      
      {/* Top Indicator */}
      <div className="absolute top-0 left-0 w-full z-50 p-6 flex justify-end items-center opacity-80 mix-blend-overlay">
        <span className="text-sm font-mono border border-white/30 px-3 py-1 rounded-full">
          {currentSection + 1} / {totalSections}
        </span>
      </div>

      {/* ✅ SCROLLABLE CONTENT AREA */}
      <div 
        ref={containerRef}
        className="w-full h-full overflow-y-auto overflow-x-hidden pt-24 pb-20 px-4 md:px-8 custom-scrollbar"
      >
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={section.title} 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="w-full flex flex-col items-center"
            >
              {/* Header Title */}
              <motion.div variants={itemVariants} className="text-center mb-12 max-w-2xl">
                <h1 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-xl tracking-tight">
                  {section.title}
                </h1>
                <div className="h-1 w-20 bg-rose-500/50 mx-auto rounded-full mb-4" />
                <p className="text-lg text-white/80 leading-relaxed font-light drop-shadow-md">
                  {section.description}
                </p>
              </motion.div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 w-full justify-items-center">
                {section.cards.map((text, i) => (
                  <motion.div 
                    key={`${currentSection}-${i}`} 
                    variants={itemVariants}
                    className="w-full max-w-sm flex justify-center"
                  >
                    {/* ✅ CORRECTED: Added 'content' and 'type' props */}
                    <RevealCard
                      frontTitle={`Message ${i + 1}`}
                      frontEmoji="💌"
                      onReveal={handleReveal}
                      content={text} 
                      type="text"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Continue Button */}
              <div className="h-32 flex items-center justify-center mt-12">
                <AnimatePresence>
                  {revealed >= section.cards.length && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <button
                        onClick={handleNext}
                        className="
                          relative px-12 py-4
                          bg-gradient-to-r from-rose-600 to-rose-500
                          text-white
                          rounded-full
                          font-semibold
                          text-lg
                          shadow-[0_0_25px_rgba(225,29,72,0.6)]
                          hover:shadow-[0_0_40px_rgba(225,29,72,0.8)]
                          transition-all duration-300
                          border border-white/10
                        "
                      >
                        {currentSection === totalSections - 1 ? "Complete ❤️" : "Continue 💖"}
                      </button>
                    </motion.div>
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