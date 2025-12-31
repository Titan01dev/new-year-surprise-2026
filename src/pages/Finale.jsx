import { motion } from "framer-motion";
import { useEffect } from "react";
import reasons from "../data/reasons100";

export default function Finale({ onFinish }) {

  // ✅ Always start Finale from the top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen px-6 pt-24 pb-16 text-white">

      {/* TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-20"
      >
        <h1 className="
          text-4xl md:text-6xl 
          font-extrabold 
          mb-4 
          bg-gradient-to-r 
          from-pink-300 via-rose-400 to-red-400 
          bg-clip-text text-transparent
        ">
          100 Reasons Why I Love You ❤️
        </h1>

        <p className="text-white/70 max-w-xl mx-auto text-lg">
          These aren’t just words.  
          They’re feelings I carry quietly, every day.
        </p>
      </motion.div>

      {/* REASONS GRID */}
      {Array.isArray(reasons) && reasons.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="
                bg-white/10
                backdrop-blur-xl
                border border-white/20
                rounded-2xl
                p-5
                shadow-lg
                hover:scale-[1.02]
                transition
              "
            >
              <span className="text-rose-400 font-bold">
                #{index + 1}
              </span>
              <p className="mt-2 text-white/90 leading-relaxed">
                {reason}
              </p>
            </motion.div>
          ))}
        </div>
      )}

      {/* FINAL MESSAGE */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-center mt-24"
      >
        <p className="text-white/80 text-lg">
          And even after 100 reasons…  
          I still feel there are more. 🌻
        </p>
      </motion.div>
      <div className="flex justify-center mt-16">
  <button
    onClick={onFinish}
    className="
      px-10 py-4
      bg-rose-600
      text-white
      rounded-full
      font-semibold
      text-lg
      shadow-lg
      hover:scale-105
      transition
    "
  >
    One Last Letter 💌
  </button>
</div>


    </div>
  );
}
