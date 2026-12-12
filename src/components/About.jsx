import { motion } from "framer-motion";
import { about, brands } from "../portfolioData";

export default function About() {
  const loop = [...brands, ...brands];
  return (
    <section id="about" className="px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">{about.title}</h2>
          <ul className="mt-8 space-y-4">
            {about.philosophy.map((p) => (
              <li key={p.title} className="rounded-2xl p-5" style={{ background: "linear-gradient(120deg,#F3E8FF,#FFFFFF)" }}>
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-1 text-charcoal/75">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-charcoal/80">
          {about.story.map((t, i) => <p key={i} className={i === 0 ? "font-display text-2xl leading-snug text-charcoal" : ""}>{t}</p>)}
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-6xl overflow-hidden border-y border-charcoal/10 py-6" aria-label="Past brand collaborations">
        <motion.div className="flex w-max gap-12" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
          {loop.map((b, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-2xl italic text-charcoal/70">
              {b}<span className="text-marigold" aria-hidden>✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
