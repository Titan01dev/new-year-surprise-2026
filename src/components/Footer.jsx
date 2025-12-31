// components/Footer.jsx
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="fixed bottom-6 left-0 right-0 z-40 flex justify-center items-center pointer-events-none">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="
          pointer-events-auto
          bg-white/10
          backdrop-blur-md
          border border-white/20
          shadow-lg
          px-6 py-2
          rounded-full
          flex items-center gap-2
          text-sm sm:text-base
          text-white/90
          font-medium
          tracking-wide
        "
      >
        <span>Made with</span>
        
        {/* Beating Heart Animation */}
        <motion.span
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
          className="text-red-500 drop-shadow-md text-lg"
        >
          ❤️
        </motion.span>
        
        <span>by</span>
        
        {/* Your Name with Golden Gradient */}
        <span className="font-bold bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 bg-clip-text text-transparent">
          Sandeep
        </span>

        <span>just for you🌻</span>
      </motion.div>
    </footer>
  );
}