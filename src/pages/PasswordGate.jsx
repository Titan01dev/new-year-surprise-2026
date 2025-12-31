import { useState } from "react";
import { motion } from "framer-motion";

export default function PasswordGate({ onSuccess }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // New state for toggle

  const handleSubmit = () => {
    if (password.trim().toLowerCase() === "sunflower") {
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 text-white text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="
          bg-white/10
          backdrop-blur-2xl
          border border-white/30
          rounded-[2.5rem]
          p-10
          max-w-md
          shadow-[0_20px_50px_rgba(0,0,0,0.3)]
          flex flex-col gap-8
          relative
          overflow-hidden
        "
      >
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-rose-500/20 blur-[80px] pointer-events-none" />

        <div>
          <div className="text-7xl mb-4 drop-shadow-md">🌻</div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
            One Last Lock
          </h1>
        </div>

        <div className="space-y-4">
          <p className="text-lg leading-relaxed text-white/90 font-medium">
            "हरी डंडी, पीला मकान, सूरज को देखता है, होकर मेहरबान।"
          </p>
          <p className="text-rose-200/80 text-sm italic">
            Password bataiye phir jaaiye 💖
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {/* INPUT CONTAINER */}
          <div className="relative flex items-center">
            <input
              type={showPassword ? "text" : "password"} // Toggles between text and password
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Password here Mam..."
              className="
                w-full
                px-6 py-4
                pr-14
                rounded-2xl
                bg-white/20
                border border-white/20
                text-white
                placeholder:text-white/40
                outline-none
                text-center
                text-lg
                focus:bg-white/30
                transition-all
              "
            />
            
            {/* TOGGLE BUTTON */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 text-xl opacity-70 hover:opacity-100 transition-opacity"
            >
              {showPassword ? "👁️" : "🙈"}
            </button>
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }}
              className="text-rose-300 text-sm font-semibold"
            >
              Arre ye galat hai hint dekhiye 💔
            </motion.p>
          )}
        </div>

        <div className="space-y-6">
          <p className="text-white/60 text-xs uppercase tracking-[0.2em] font-bold">
            Hint: The name and emoji I use 🌻
          </p>

          <motion.button
            onClick={handleSubmit}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              w-full
              py-4
              bg-gradient-to-r from-rose-500 to-pink-600
              text-white
              rounded-2xl
              font-bold
              text-xl
              shadow-[0_10px_25px_-5px_rgba(225,29,72,0.4)]
              hover:shadow-rose-500/40
              transition-all
            "
          >
            Unlock 💖
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}