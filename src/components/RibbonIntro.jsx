import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Scissors } from "lucide-react";

const satin = "repeating-linear-gradient(90deg,rgba(0,0,0,.18) 0 2px,rgba(255,255,255,.06) 2px 26px,rgba(0,0,0,.2) 26px 40px),linear-gradient(180deg,#B3122F,#6E0B1E)";

export default function RibbonIntro({ onDone }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState("idle"); // idle -> cut -> open

  useEffect(() => {
    if (reduce) { onDone(); return; }
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [reduce, onDone]);

  const sparks = useMemo(
    () => Array.from({ length: 44 }, (_, i) => {
      const a = Math.random() * Math.PI * 2, d = 140 + Math.random() * 360;
      return { x: Math.cos(a) * d, y: Math.sin(a) * d, s: 4 + Math.random() * 8, r: Math.random() * 540, c: ["#FFB703", "#FFD166", "#FF5E5B", "#FFFFFF"][i % 4], round: i % 3 === 0 };
    }), []
  );

  const cut = () => {
    if (phase !== "idle") return;
    setPhase("cut");
    setTimeout(() => setPhase("open"), 1000);
    setTimeout(onDone, 2500);
  };
  const skip = () => { setPhase("open"); setTimeout(onDone, 900); };
  const cutting = phase !== "idle";
  const half = (side) => ({
    animate: cutting ? { rotate: side === "l" ? 14 : -14, y: 90, opacity: 0 } : { rotate: 0, y: 0, opacity: 1 },
    transition: { duration: 0.9, ease: "easeIn" },
    style: { transformOrigin: side === "l" ? "left center" : "right center", background: satin, boxShadow: "inset 0 0 0 2px #FFB703, 0 14px 30px rgba(0,0,0,.35)" },
  });

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden" role="dialog" aria-label="Opening ceremony">
      {/* curtains */}
      {["l", "r"].map((s) => (
        <motion.div
          key={s}
          className={`absolute top-0 h-full w-1/2 ${s === "l" ? "left-0 border-r-4" : "right-0 border-l-4"} border-marigold`}
          style={{ background: satin, boxShadow: "inset 0 -60px 80px rgba(0,0,0,.35)" }}
          animate={{ x: phase === "open" ? (s === "l" ? "-101%" : "101%") : "0%" }}
          transition={{ duration: 1.3, ease: [0.77, 0, 0.18, 1] }}
        />
      ))}

      <motion.div animate={{ opacity: phase === "open" ? 0 : 1 }} transition={{ duration: 0.5 }} className="absolute inset-0">
        {/* ribbon halves */}
        <motion.div className="absolute left-0 top-1/2 h-14 w-1/2 -translate-y-1/2" {...half("l")}>
          <div className="absolute inset-x-0 top-1.5 h-2 bg-white/30 blur-[1px]" />
        </motion.div>
        <motion.div className="absolute right-0 top-1/2 h-14 w-1/2 -translate-y-1/2" {...half("r")}>
          <div className="absolute inset-x-0 top-1.5 h-2 bg-white/30 blur-[1px]" />
        </motion.div>

        {/* gold bow */}
        <motion.svg viewBox="0 0 160 90" className="absolute left-1/2 top-1/2 w-40 -translate-x-1/2 -translate-y-1/2 drop-shadow-xl"
          animate={{ scale: cutting ? 0 : 1, opacity: cutting ? 0 : 1 }} transition={{ duration: 0.5, delay: 0.5 }} aria-hidden>
          <defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE08A" /><stop offset=".5" stopColor="#FFB703" /><stop offset="1" stopColor="#C98A00" /></linearGradient></defs>
          <path d="M80 45 C40 0 5 10 12 45 C5 80 40 90 80 45Z" fill="url(#gold)" />
          <path d="M80 45 C120 0 155 10 148 45 C155 80 120 90 80 45Z" fill="url(#gold)" />
          <circle cx="80" cy="45" r="13" fill="url(#gold)" stroke="#8A5A00" strokeWidth="1.5" />
        </motion.svg>

        {/* scissors */}
        <motion.button
          onClick={cut}
          aria-label="Cut the ribbon"
          className="absolute left-1/2 top-1/2 grid h-20 w-20 -ml-10 -mt-[7.5rem] place-items-center rounded-full bg-ivory/10 backdrop-blur-sm ring-2 ring-marigold"
          animate={cutting ? { y: [0, 56, 56], rotate: [0, -18, 18, -18, 0], opacity: [1, 1, 0] } : { y: [0, -10, 0] }}
          transition={cutting ? { duration: 0.9 } : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.1 }}
        >
          <Scissors size={38} color="#FFB703" strokeWidth={2} style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,.5))" }} />
        </motion.button>

        {/* prompt */}
        <motion.div className="absolute inset-x-0 bottom-[16%] text-center" animate={{ opacity: cutting ? 0 : 1 }}>
          <button onClick={cut} className="font-display text-3xl italic text-white sm:text-5xl">Cut the Ribbon to Enter</button>
          <p className="mt-2 text-sm text-white/80">Click the scissors</p>
        </motion.div>

        {/* confetti */}
        {cutting && sparks.map((p, i) => (
          <motion.span key={i} className="absolute left-1/2 top-1/2"
            style={{ width: p.s, height: p.s * (p.round ? 1 : 1.8), background: p.c, borderRadius: p.round ? "50%" : 2 }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
            animate={{ x: p.x, y: p.y + 160, opacity: 0, scale: 1, rotate: p.r }}
            transition={{ duration: 1.6, delay: 0.55, ease: "easeOut" }} />
        ))}
      </motion.div>

      <button onClick={skip} className="absolute right-4 top-4 z-10 rounded-full px-3 py-1 text-xs text-white/80 underline-offset-4 hover:text-white hover:underline">Skip intro</button>
    </div>
  );
}
