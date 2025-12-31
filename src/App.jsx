import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import LetterEnvelope from "./pages/LetterEnvelope";
import Finale from "./pages/Finale";
import DeepConnection from "./pages/DeepConnection";
import PasswordGate from "./pages/PasswordGate";
import Fireworks from "./components/Fireworks"; 
import Countdown from "./components/Countdown";
import CakeCut from "./components/CakeCut";
import Footer from "./components/Footer";
import Journey from "./pages/Journey";
import ExamLock from "./pages/ExamLock";

// --- LOCAL COMPONENT: CONFETTI FOR REVEAL PAGE ---
const ConfettiPiece = ({ delay }) => {
  const randomColor = ["#FFD700", "#FF4500", "#00BFFF", "#32CD32", "#FF69B4"][
    Math.floor(Math.random() * 5)
  ];
  const randomX = Math.random() * 100;

  return (
    <motion.div
      initial={{ y: "-10vh", x: `${randomX}vw`, rotate: 0, opacity: 1 }}
      animate={{
        y: "110vh",
        rotate: 360 + Math.random() * 360,
        x: `${randomX + (Math.random() * 10 - 5)}vw`,
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        delay: delay,
        ease: "linear",
        repeat: Infinity,
        repeatDelay: Math.random() * 5,
      }}
      className="absolute w-3 h-6 rounded-sm z-0 pointer-events-none"
      style={{ backgroundColor: randomColor }}
    />
  );
};

export default function App() {
  const [stage, setStage] = useState("countdown");

  return (
    // ✅ FIXED: Removed 'bg-[#0a0a0a]'. Now it is transparent for your background.
    <div className="relative w-full min-h-screen overflow-hidden">
      
      {/* Global Background Fireworks */}
      <Fireworks />

      <main className="relative z-10 w-full min-h-screen px-4">

        {/* ================= NON-SCROLL SCREENS ================= */}
        <AnimatePresence mode="wait">

          {stage === "countdown" && (
            <motion.div
              key="countdown"
              className="min-h-screen flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <Countdown onComplete={() => setStage("cake")} />
            </motion.div>
          )}

          {stage === "cake" && (
            <motion.div
              key="cake"
              className="min-h-screen flex items-center justify-center"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <CakeCut onCut={() => setStage("reveal")} />
            </motion.div>
          )}

          {/* THE GRAND SURPRISE REVEAL PAGE */}
          {stage === "reveal" && (
            <motion.div
              key="reveal"
              className="min-h-screen flex flex-col items-center justify-center relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            >
              {/* 1. PAPER POP CONFETTI LAYER */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 40 }).map((_, i) => (
                  <ConfettiPiece key={i} delay={Math.random() * 2} />
                ))}
              </div>

              {/* 2. MAIN CONTENT CARD */}
              <motion.div
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="
                  relative z-10
                  bg-white/10 backdrop-blur-2xl
                  border border-white/20
                  shadow-[0_0_60px_rgba(236,72,153,0.3)]
                  rounded-[3rem]
                  p-8 md:p-12
                  text-center
                  flex flex-col items-center gap-6
                  max-w-2xl w-full
                "
              >
                {/* Badge */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-6 py-2 rounded-full shadow-lg text-xs tracking-widest uppercase"
                >
                  It's Finally Here
                </motion.div>

                {/* 2026 Typography */}
                <div className="space-y-2">
                  <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-md">
                    Happy New Year
                  </h1>
                  <motion.h1 
                    className="text-8xl md:text-9xl font-serif italic font-bold text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 via-yellow-500 to-yellow-700 drop-shadow-xl"
                    animate={{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }}
                    transition={{ repeat: Infinity, duration: 5 }}
                  >
                    2026
                  </motion.h1>
                </div>

                {/* The Heartfelt Wish */}
                <div className="space-y-4 max-w-lg">
                  <p className="text-white/90 text-lg md:text-xl font-light leading-relaxed">
                  ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात्॥ May this year Mahadev bring you closer to your dreams, 
                    and keep that beautiful smile on your face.
                  </p>
                  <p className="text-white/90 text-lg md:text-xl font-light leading-relaxed">
                    Ye mera best waplon tha jo maine aapke upcoming birthday k liye soch kar rakha par mai agar aapko abhi kho dunga to mere pass kuch rah k bhi kya karega. I promise to be there for every high and every low.
                  </p>
                  <p className="text-2xl font-serif italic text-rose-300 pt-2">
                    Your's Sandeep!❤️
                  </p>
                </div>

                {/* Continue Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStage("journey")}
                  className="
                    mt-4 px-10 py-4 
                    bg-gradient-to-r from-rose-600 to-red-600 
                    text-white rounded-full 
                    font-bold text-lg shadow-lg 
                    hover:shadow-rose-500/50 
                    transition-all
                  "
                >
                  Start Our Journey ✨
                </motion.button>
              </motion.div>
            </motion.div>
          )}

          {stage === "exam-lock" && (
            <motion.div
              key="exam-lock"
              className="min-h-screen flex items-center justify-center"
            >
              <ExamLock onUnlock={() => setStage("password")} />
            </motion.div>
          )}

          {stage === "password" && (
            <motion.div
              key="password"
              className="min-h-screen flex items-center justify-center"
            >
              <PasswordGate onSuccess={() => setStage("deep")} />
            </motion.div>
          )}

        </AnimatePresence>

        {/* ================= SCROLLABLE SCREENS (NO ANIMATION) ================= */}

        {stage === "journey" && (
          <div className="min-h-screen overflow-y-auto">
            <Journey onFinish={() => setStage("exam-lock")} />
          </div>
        )}

        {stage === "deep" && (
          <div className="min-h-screen overflow-y-auto">
            <DeepConnection onFinish={() => setStage("finale")} />
          </div>
        )}

        {stage === "finale" && (
          <div className="min-h-screen overflow-y-auto">
            <Finale onFinish={() => setStage("letter")} />
          </div>
        )}

        {stage === "letter" && (
          <div className="min-h-screen overflow-y-auto">
            <LetterEnvelope />
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}