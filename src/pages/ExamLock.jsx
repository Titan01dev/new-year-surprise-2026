import { motion } from "framer-motion";

const EXAM_UNLOCK_DATE = new Date();

export default function ExamLock({ onUnlock }) {
  const now = new Date();
  const isUnlocked = now >= EXAM_UNLOCK_DATE;

  const remainingTime = EXAM_UNLOCK_DATE - now;

  const days = Math.max(0, Math.floor(remainingTime / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((remainingTime / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((remainingTime / (1000 * 60)) % 60));

  return (
    <div className="min-h-screen flex items-center justify-center px-6 text-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="
          bg-white/10
          backdrop-blur-2xl
          border border-white/30
          rounded-[2.5rem]
          p-10
          max-w-md
          shadow-[0_20px_50px_rgba(0,0,0,0.3)]
          flex flex-col gap-6
          relative
          overflow-hidden
        "
      >
        {/* Soft glow behind the card */}
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-rose-500/20 blur-3xl pointer-events-none" />

        {!isUnlocked ? (
          <>
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="text-7xl mb-2"
            >
              🔒
            </motion.div>

            <div className="space-y-2">
              <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                Exam Lock
              </h1>
              <p className="text-white/80 leading-relaxed font-medium">
                Focus on your exam first! The next secret messages are waiting for you... 💌
              </p>
            </div>

            {/* Countdown Box */}
            <div className="bg-black/20 rounded-2xl py-4 px-6 border border-white/10">
              <p className="text-xs uppercase tracking-widest text-white/50 mb-2">Unlocking In</p>
              <div className="text-2xl font-mono font-bold text-rose-300 flex justify-center gap-4">
                <span>{days}d</span>
                <span>{hours}h</span>
                <span>{minutes}m</span>
              </div>
            </div>
          </>
        ) : (
          <>
            <motion.div 
              initial={{ scale: 0 }} 
              animate={{ scale: 1 }} 
              className="text-7xl mb-2"
            >
              🙈
            </motion.div>

            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                A Little Request 💖
              </h1>

              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 text-left">
                <p className="text-white/90 leading-relaxed italic text-sm md:text-base">
                  "First of all I am so sorry for using our conversation's Screenshots without taking your consent. 
                  I promise everything is safe and will be safe before and after my death. 
                  So agar abtak aapko kuch bhi bura laga ho to dil se sorry uske liye."
                </p>
              </div>
            </div>

            <motion.button
              onClick={onUnlock}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                mt-4
                px-8 py-4
                bg-gradient-to-r from-rose-500 to-pink-600
                text-white
                rounded-2xl
                font-bold
                text-xl
                shadow-[0_10px_25px_-5px_rgba(225,29,72,0.4)]
                transition-all
              "
            >
              Continue ✨
            </motion.button>
          </>
        )}
      </motion.div>
    </div>
  );
}