import { motion } from "framer-motion";
import { creator, navLinks } from "../portfolioData";

export const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Navbar() {
  return (
    <motion.header initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
      style={{ top: "env(safe-area-inset-top, 0px)" }} className="sticky z-40 border-b border-white/60 bg-white/60 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
          className="grid h-10 w-10 place-items-center rounded-full bg-charcoal font-display text-lg text-ivory">{creator.monogram}</button>
        <ul className="hidden gap-8 text-sm font-medium md:flex">
          {navLinks.map(([label, id]) => (
            <li key={id}><button onClick={() => go(id)} className="transition hover:text-coral">{label}</button></li>
          ))}
        </ul>
        <button onClick={() => go("contact")}
          className="rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-coral/30 transition hover:scale-105">
          Book a Collab
        </button>
      </nav>
    </motion.header>
  );
}
