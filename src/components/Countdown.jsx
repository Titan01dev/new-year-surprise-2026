import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Helper component for each time block
const TimeUnit = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="
      relative 
      bg-white/10 
      backdrop-blur-md 
      border border-white/20 
      rounded-2xl 
      w-16 h-20 sm:w-20 sm:h-24 
      flex items-center justify-center 
      shadow-lg 
      overflow-hidden
    ">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value} // This triggers the slide animation when numbers change
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="
            absolute 
            text-2xl sm:text-4xl 
            font-bold 
            bg-gradient-to-b from-yellow-200 via-yellow-400 to-yellow-600 
            bg-clip-text text-transparent
          "
        >
          {/* Pad with zero if less than 10 */}
          {value < 10 ? `0${value}` : value}
        </motion.span>
      </AnimatePresence>
    </div>
    <span className="text-xs sm:text-sm text-white/60 font-medium mt-2 uppercase tracking-widest">
      {label}
    </span>
  </div>
);

export default function Countdown({ onComplete }) {
  // 1. Initial State is 0 to prevent "NaN" crash
  const [timeLeft, setTimeLeft] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // 2. Mark as client-side to avoid hydration errors
    setIsClient(true);

    // 3. Use ISO Date format (YYYY-MM-DD) which works in ALL browsers
    const targetDate = new Date("2026-01-01T00:00:00").getTime();

    const calculateTime = () => {
      const now = Date.now();
      const diff = targetDate - now;
      
      if (diff <= 0) {
        setTimeLeft(0);
        return true; // Finished
      }
      setTimeLeft(diff);
      return false; // Keep going
    };

    // Run once immediately
    if (calculateTime()) {
      onComplete && onComplete();
      return;
    }

    const timer = setInterval(() => {
      const isFinished = calculateTime();
      if (isFinished) {
        clearInterval(timer);
        onComplete && onComplete();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [onComplete]);

  // 4. Safe Calculation: If timeLeft is 0, these will just be 0, not NaN
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / 1000 / 60) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  // 5. Prevent rendering until client is ready (Fixes white screen)
  if (!isClient) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="
        bg-black/20
        backdrop-blur-3xl
        border border-white/20
        rounded-[2.5rem]
        p-8 sm:p-12
        text-center
        shadow-[0_0_50px_rgba(0,0,0,0.5)]
        max-w-2xl
        w-[90%]
        flex flex-col items-center gap-8
      "
    >
      {/* HEADER */}
      <div className="space-y-2">
        <motion.h1 
          animate={{ textShadow: ["0 0 10px #fbbf24", "0 0 20px #fbbf24", "0 0 10px #fbbf24"] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-3xl sm:text-5xl font-bold text-white tracking-wide"
        >
          New Year Countdown
        </motion.h1>
        <p className="text-white/70 text-sm sm:text-base font-light tracking-widest uppercase">
          Let the countdown end ⏰
        </p>
        <p className="text-white/70 text-sm sm:text-base font-light tracking-widest uppercase">
          Waiting for the magic moment ✨
        </p>
      </div>

      {/* TIMER GRID */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
        <TimeUnit value={days} label="Days" />
        <TimeUnit value={hours} label="Hours" />
        <TimeUnit value={minutes} label="Mins" />
        <TimeUnit value={seconds} label="Secs" />
      </div>

      {/* DIVIDER */}
      <div className="w-1/2 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      {/* ACTION BUTTON */}
      <motion.button
        onClick={onComplete}
        whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255, 215, 0, 0.6)" }}
        whileTap={{ scale: 0.95 }}
        className="
          group
          relative
          px-8 py-4
          bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-600
          text-white
          rounded-full
          font-bold
          text-lg
          shadow-lg
          overflow-hidden
        "
      >
        <span className="relative z-10 flex items-center gap-2">
          Start the Surprise 💖
        </span>
        
        {/* Shine Effect on Hover */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12" />
      </motion.button>
    </motion.div>
  );
}