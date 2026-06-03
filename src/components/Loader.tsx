import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 bg-[#111111] z-[9999] flex flex-col justify-center items-center"
        >
          {/* Main Gold Ornate Spinner */}
          <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Outer spinning gold ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
              className="absolute w-20 h-20 border-t-2 border-b-2 border-r border-[#D4AF37] rounded-full"
            />
            {/* Inner spinning counter-clockwise ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
              className="absolute w-14 h-14 border-r-2 border-l-2 border-[#F8E8E8]/30 rounded-full"
            />
            {/* Center golden spark */}
            <motion.div
              animate={{ scale: [0.9, 1.15, 0.9] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-3 h-3 bg-[#D4AF37] rounded-full shadow-[0_0_12px_#D4AF37]"
            />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-8 font-serif text-3xl tracking-[0.25em] text-[#D4AF37] font-semibold text-center uppercase"
          >
            J & M. Glows
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-2 font-sans text-[10px] tracking-[0.4em] text-white uppercase text-center"
          >
            Cosmetics de Haute Gamme
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
