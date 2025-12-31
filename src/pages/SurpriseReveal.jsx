import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom"; // Import the router hook

// Note: Added "../" because we are inside the 'pages' folder
import Fireworks from "../components/Fireworks";
import Countdown from "../components/Countdown";
import CakeCut from "../components/CakeCut";
import Footer from "../components/Footer";

export default function SurpriseReveal() { // Renamed from 'App' to 'SurpriseReveal'
  const [stage, setStage] = useState("countdown");
  const navigate = useNavigate(); // Initialize hook

  // Function to handle navigation
  const handleNextPage = () => {
    navigate("/next-page"); // Use React Router for smooth transition
  };

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden">
      
      <Fireworks />

      <main className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        <AnimatePresence mode="wait">
          
          {/* STAGE 1: COUNTDOWN */}
          {stage === "countdown" && (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 1 }}
              className="w-full flex justify-center"
            >
              <Countdown onComplete={() => setStage("cake")} />
            </motion.div>
          )}

          {/* STAGE 2: CAKE CUTTING */}
          {stage === "cake" && (
            <motion.div
              key="cake"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
              className="w-full flex justify-center"
            >
              <CakeCut onCut={() => setStage("final")} />
            </motion.div>
          )}

          {/* STAGE 3: FINAL MESSAGE + NAVIGATION BUTTON */}
          {stage === "final" && (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", duration: 1.2 }}
              className="relative text-center bg-white/10 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-white/20 shadow-2xl max-w-lg flex flex-col gap-6 items-center"
            >
              <div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 bg-clip-text text-transparent mb-4">
                  Happy New Year! 🎆
                </h1>
                <p className="text-white/80 text-lg font-light leading-relaxed">
                  The countdown is over, but our story is just beginning.
                  I have one more surprise for you.
                </p>
              </div>

              <motion.button
                onClick={handleNextPage}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-rose-600 text-white rounded-full font-bold text-lg shadow-[0_0_30px_rgba(225,29,72,0.6)] overflow-hidden mt-2"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Open Next Page 🎁
                </span>
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12" />
              </motion.button>
              
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      <Footer />
      
    </div>
  );
}