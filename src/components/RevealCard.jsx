import { motion } from "framer-motion";
import { useState } from "react";

export default function RevealCard({
  frontTitle = "Memory",
  frontEmoji = "✨",
  content,
  type = "text",
  onReveal,
}) {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => {
    if (!flipped) {
      onReveal && onReveal();
      setFlipped(true);
    }
  };

  return (
    // Perspective wrapper
    <div className="group w-72 h-80" style={{ perspective: "1000px" }}>
      <motion.div
        className="relative w-full h-full cursor-pointer"
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }} // Slightly faster flip for mobile
        style={{ transformStyle: "preserve-3d" }}
        onClick={handleFlip}
      >
        
        {/* ================= FRONT SIDE (Glass) ================= */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl overflow-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Shine Effect - Runs automatically on mobile now (no hover needed) */}
          <motion.div 
            animate={{ left: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear", delay: 1 }}
            className="absolute top-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" 
          />

          {/* Emoji - Always Colorful & Beating */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="text-6xl mb-4 drop-shadow-md" // ❌ Removed 'grayscale'
          >
            {frontEmoji}
          </motion.div>

          <h3 className="text-white font-medium text-xs tracking-[0.3em] uppercase opacity-90">
            {frontTitle}
          </h3>
          <p className="text-[10px] text-white/50 mt-2 font-mono">Tap to reveal</p>
        </div>

        {/* ================= BACK SIDE (Content) ================= */}
        <div
          className={`
            absolute inset-0 rounded-[2rem] overflow-hidden shadow-2xl
            ${type === 'text' 
              ? 'bg-gradient-to-br from-rose-100 via-white to-indigo-100 border-2 border-white' // ✨ NEW: Gradient Text Card
              : 'bg-black border border-white/20' // Image Card
            }
          `}
          style={{ 
            transform: "rotateY(180deg)", 
            backfaceVisibility: "hidden" 
          }}
        >
          {type === 'image' ? (
            // IMAGE LAYOUT
            <div className="relative w-full h-full">
              <img src={content} alt="blur" className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-50" />
              <img src={content} alt="Memory" className="relative z-10 w-full h-full object-contain" />
            </div>
          ) : (
            // TEXT LAYOUT (Redesigned)
            <div className="relative w-full h-full flex items-center justify-center p-6 text-center">
              
              {/* Decorative Watermark */}
              <div className="absolute top-4 left-4 text-6xl text-rose-500/10 font-serif leading-none select-none">❝</div>
              <div className="absolute bottom-4 right-4 text-6xl text-rose-500/10 font-serif leading-none rotate-180 select-none">❝</div>

              <div className="relative z-10 overflow-y-auto max-h-full custom-scrollbar">
                <p className="text-rose-950 text-lg font-medium font-serif leading-relaxed italic">
                  {content}
                </p>
              </div>
            </div>
          )}
        </div>

      </motion.div>
    </div>
  );
}