import { motion } from "framer-motion";
import { process } from "../portfolioData";

export default function Process() {
  return (
    <section id="process" className="px-5 py-24" style={{ background: "linear-gradient(180deg,#FFFDF9,#F3E8FF88)" }}>
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl font-bold sm:text-5xl">How a collab works</h2>
        <div className="relative mt-14">
          <motion.div className="absolute left-0 right-0 top-6 hidden h-0.5 origin-left bg-marigold md:block"
            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.4, ease: "easeInOut" }} />
          <ol className="grid gap-8 md:grid-cols-4">
            {process.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full bg-coral font-display text-lg font-bold text-white shadow-lg shadow-coral/30">0{i + 1}</span>
                <h3 className="mt-5 font-display text-xl font-bold leading-tight">{s.title}</h3>
                <p className="mt-2 text-charcoal/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
