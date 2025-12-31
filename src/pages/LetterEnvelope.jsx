import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LetterEnvelope() {
  // We use a 'stage' state to control the sequence: 'sealed' -> 'untying' -> 'open'
  const [stage, setStage] = useState("sealed"); // sealed, untying, open

  const handleOpen = () => {
    if (stage === "sealed") {
      setStage("untying");
      // Wait for ribbon animation to finish before opening the scroll
      setTimeout(() => {
        setStage("open");
      }, 600);
    }
  };

  const letterParagraphs = [
    "Hello.. Sona🌻,",
    "I don’t know if words can ever fully explain what I feel, but I still wanted to try.",
    "This little journey you just went through isn’t about code, animations, or surprises. It’s about you.",
    "You came into my life quietly, but somehow changed so much. You taught me patience, made me softer, and helped me understand emotions I never knew how to express.",
    "I know I haven’t been perfect. I know I’ve made mistakes. And for that, I am truly sorry.",
    "But one thing has never changed the way I feel about you.",
    "I still care. I still wait. I still believe. It is not a proposal for you to accept my love it a journey that tell how much i love you and how i feel about you, i am not expecting anything from you not even a single word insteed of i just want to keep me alive in your heart and your life.  ",
    "and no matter where life takes us, a part of me will always choose you.",
    "Always,\nSandeep ❤️"
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="relative w-full max-w-xl flex flex-col items-center perspective-1000">
        
        <AnimatePresence mode="wait">
          {stage !== "open" ? (
            /* ================= ROLLED STATE ================= */
            <motion.div
              key="rolled"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1.1, opacity: 0, filter: "blur(10px)", transition: { duration: 0.5 } }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative cursor-pointer group z-20"
              onClick={handleOpen}
            >
              {/* The Paper Roll */}
              <motion.div 
                whileHover={{ scale: 1.02, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                className="w-72 h-24 bg-[#fdfaf5] rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-[#e6dccf] flex items-center justify-center relative overflow-hidden"
              >
                {/* Paper Texture */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-30 mix-blend-multiply" />
                
                {/* Subtle Gradient Shadow to mimic roundness */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/10 pointer-events-none" />
                
                <span className="text-gray-400 font-serif italic tracking-widest text-lg z-10">
                  Tap to untie...
                </span>
              </motion.div>

              {/* The Ribbon - Animates OFF when 'untying' */}
              <AnimatePresence>
                {stage === "sealed" && (
                  <motion.div 
                    key="ribbon"
                    initial={{ scaleY: 1 }}
                    exit={{ y: 100, opacity: 0, scaleY: 0.5, transition: { duration: 0.5 } }}
                    className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-rose-500 shadow-lg flex items-center justify-center z-20"
                  >
                    {/* Texture on ribbon */}
                    <div className="absolute inset-0 bg-black/10 bg-[url('https://www.transparenttextures.com/patterns/fabric-of-squares.png')] opacity-30" />
                    
                    {/* The Bow */}
                    <motion.div 
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                      className="w-16 h-8 bg-rose-600 rounded-full shadow-lg flex items-center justify-center text-xs text-white font-bold border border-rose-400"
                    >
                      🎀
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* ================= OPENED STATE ================= */
            <motion.div
              key="unrolled"
              initial={{ height: 100, width: 280, opacity: 0 }}
              animate={{ height: "auto", width: "100%", opacity: 1 }}
              transition={{ 
                type: "spring", 
                stiffness: 120, 
                damping: 20, 
                mass: 1.2,
                delay: 0.2 
              }}
              className="relative z-10 bg-[#fdfaf5] w-full rounded-[2rem] shadow-2xl border border-[#e6dccf] overflow-hidden"
            >
              {/* Paper Texture */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-30 mix-blend-multiply pointer-events-none" />
              
              {/* Top & Bottom curled paper shadows */}
              <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />

              {/* Content Container */}
              <motion.div 
                className="p-10 md:p-16 flex flex-col items-center gap-6"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.8, delayChildren: 0.5 } } // Slow stagger for reading
                }}
              >
                {letterParagraphs.map((text, i) => (
                  <motion.p
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
                      visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1 } }
                    }}
                    className={`
                      text-gray-800 text-lg md:text-xl leading-relaxed font-serif text-center max-w-lg
                      ${i === 0 ? "text-2xl font-bold text-rose-900 mb-4" : ""} // First line bold
                      ${i === letterParagraphs.length - 1 ? "mt-8 font-dancing-script text-2xl text-rose-600" : ""} // Signature style
                    `}
                  >
                    {text}
                  </motion.p>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}