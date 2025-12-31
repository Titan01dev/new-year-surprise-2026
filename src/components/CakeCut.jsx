import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

// --- COMPONENT: SINGLE FIREWORK EXPLOSION ---
const Firework = ({ color, delay, x, y }) => {
  const particles = Array.from({ length: 12 });
  return (
    <div 
      className="absolute pointer-events-none z-50" 
      style={{ left: x, top: y }}
    >
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
          animate={{
            opacity: [1, 1, 0],
            scale: [0, 1, 0.5],
            x: Math.cos((i / 12) * Math.PI * 2) * 100 + (Math.random() * 20 - 10),
            y: Math.sin((i / 12) * Math.PI * 2) * 100 + (Math.random() * 20 - 10),
          }}
          transition={{ duration: 1.2, delay: delay, ease: "easeOut" }}
          className="absolute w-2 h-2 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
};

// --- COMPONENT: FIREWORKS DISPLAY ---
const FireworkDisplay = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none w-full h-full">
      {/* Top Left - Gold */}
      <Firework x="20%" y="30%" color="#FFD700" delay={0} />
      {/* Top Right - Red */}
      <Firework x="80%" y="25%" color="#FF4500" delay={0.2} />
      {/* Center - Silver */}
      <Firework x="50%" y="40%" color="#E0E0E0" delay={0.4} />
      {/* Bottom Left - Pink */}
      <Firework x="30%" y="60%" color="#FF1493" delay={0.6} />
      {/* Bottom Right - Gold */}
      <Firework x="70%" y="55%" color="#FFD700" delay={0.8} />
    </div>
  );
};

export default function CakeCut({ onCut }) {
  const boxRef = useRef(null);
  const [isCut, setIsCut] = useState(false);

  // Check collision between knife and cake box
  const checkCut = (info) => {
    if (isCut || !boxRef.current) return;

    const boxRect = boxRef.current.getBoundingClientRect();
    const point = info.point; 

    // Simple hit detection
    const isOverCake =
      point.x >= boxRect.left &&
      point.x <= boxRect.right &&
      point.y >= boxRect.top &&
      point.y <= boxRect.bottom;

    if (isOverCake) {
      setIsCut(true);
      if (navigator.vibrate) navigator.vibrate([100, 50, 100]); // Double vibe for firecrackers
      
      setTimeout(() => {
        onCut && onCut();
      }, 3000); // Wait 3s to enjoy fireworks
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-[70vh] w-full overflow-hidden">
      
      {/* FIREWORKS LAYER (Shows when cut) */}
      {isCut && <FireworkDisplay />}

      {/* GLASS CARD */}
      <motion.div
        className="
          relative
          bg-white/30
          backdrop-blur-xl
          border border-white/50
          shadow-2xl
          rounded-3xl
          p-8 md:p-10
          flex flex-col items-center gap-6
          max-w-md w-[90%]
          z-10
        "
      >
        {/* CAKE SECTION */}
        <div ref={boxRef} className="relative group p-4">
          <motion.img
            src="/cake.png"
            alt="New Year Cake"
            animate={isCut ? { scale: 1.05, y: 10 } : {}}
            transition={{ type: "spring", bounce: 0.5 }}
            className="w-64 sm:w-72 md:w-80 object-contain select-none drop-shadow-lg relative z-10"
          />

          {/* New Year '2026' Badge */}
          {!isCut && (
             <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-md animate-bounce z-20">
               2026
             </div>
          )}

          {/* Cut Line Animation (Golden Beam) */}
          <AnimatePresence>
            {isCut && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "100%", opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute top-0 left-1/2 w-1.5 -translate-x-1/2 bg-gradient-to-b from-transparent via-yellow-400 to-transparent z-20 shadow-[0_0_20px_rgba(255,215,0,0.9)]"
              />
            )}
          </AnimatePresence>
        </div>

        {/* --- TEXT BOX CONTAINER --- */}
        <motion.div 
          layout
          className="
            w-full
            bg-white/40
            backdrop-blur-md
            border border-white/40
            rounded-2xl
            p-6
            shadow-lg
            text-center
            relative
            z-0
          "
        >
          <motion.h2 
            className="text-2xl md:text-3xl font-bold text-slate-800 mb-2"
            animate={isCut ? { scale: 1.1, color: "#D97706" } : {}}
          >
            {isCut ? "Happy New Year! 🎆" : "Let's cut the Cake together💕"}
          </motion.h2>
          <motion.p 
            className="text-slate-700 font-medium text-sm md:text-base"
            animate={{ opacity: isCut ? 0.7 : 1 }}
          >
            {isCut ? "Wishing you a sparkling year ahead!" : "Move the Knife on the cake ☝️"}
          </motion.p>
        </motion.div>

        {/* KNIFE */}
        <motion.div
          drag
          dragSnapToOrigin={!isCut}
          // ✅ FIXED: Updated rotation on hover to match the cutting angle
          whileHover={{ scale: 1.1, rotate: 210, cursor: "grab" }}
          whileTap={{ scale: 0.9, rotate: 210, cursor: "grabbing" }}
          // ✅ FIXED: Base animation now maintains the 225deg (Handle Up, Blade Down) rotation
          animate={isCut 
            ? { opacity: 0, scale: 0, x: 100, rotate: 225 } 
            : { y: [0, -12, 0], rotate: 225 }
          }
          transition={isCut ? { duration: 0.5 } : { repeat: Infinity, duration: 2, ease: "easeInOut" }}
          onDrag={(e, info) => checkCut(info)}
          className="
            absolute
            -right-2 bottom-24
            sm:-right-10 sm:bottom-28
            z-50
            text-7xl
            filter drop-shadow-xl
          "
          style={{ touchAction: "none" }}
        >
          🔪
        </motion.div>
      </motion.div>
    </div>
  );
}