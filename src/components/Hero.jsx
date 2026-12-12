import { motion, useScroll, useTransform } from "framer-motion";
import { Instagram, Youtube, Linkedin } from "lucide-react";
import { creator, stats } from "../portfolioData";
import { go } from "./Navbar";

const floats = [
  { Icon: Instagram, label: "Instagram", href: creator.instagram, cls: "-left-6 top-16", depth: -50, color: "#FF5E5B" },
  { Icon: Youtube, label: "YouTube", href: creator.youtube, cls: "-right-5 top-1/2", depth: 40, color: "#FF5E5B" },
  { Icon: Linkedin, label: "LinkedIn", href: creator.linkedin, cls: "left-4 bottom-10", depth: -30, color: "#1E1B18" },
];

function FloatIcon({ Icon, label, href, cls, depth, color, i, scrollY }) {
  const y = useTransform(scrollY, [0, 700], [0, depth]);
  return (
    <motion.a href={href} target="_blank" rel="noreferrer" aria-label={label} style={{ y }}
      className={`absolute ${cls} grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-xl`}>
      <motion.span animate={{ y: [0, -8, 0] }} transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}>
        <Icon size={24} color={color} />
      </motion.span>
    </motion.a>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const frameY = useTransform(scrollY, [0, 700], [0, -50]);
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-14 md:pt-20" style={{ background: "radial-gradient(900px 500px at 85% 10%, #F3E8FF, transparent 70%)" }}>
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="font-display text-xl italic text-coral">{creator.name} · {creator.title}</p>
          <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">{creator.headline}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal/75">{creator.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-full bg-white px-5 py-3 shadow-[0_8px_30px_-12px_rgba(30,27,24,.25)]">
                <span className="font-display text-xl font-bold">{s.value}</span>
                <span className="ml-2 text-sm text-charcoal/70">{s.label}</span>
              </div>
            ))}
          </div>
          <button onClick={() => go("contact")} className="mt-9 rounded-full bg-charcoal px-8 py-4 font-bold text-ivory transition hover:scale-105">
            Book a Collab
          </button>
        </div>

        <motion.div style={{ y: frameY }} className="relative mx-auto w-full max-w-sm">
          <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border-[10px] border-white shadow-2xl"
            style={{ background: "linear-gradient(160deg,#F3E8FF,#FFB703 140%)" }}>
            {creator.portrait
              ? <img src={creator.portrait} alt={creator.name} className="h-full w-full object-cover" />
              : <div className="grid h-full place-items-center font-display text-8xl text-charcoal/30" aria-hidden>{creator.monogram}</div>}
          </div>
          {floats.map((f, i) => <FloatIcon key={f.label} {...f} i={i} scrollY={scrollY} />)}
        </motion.div>
      </div>
    </section>
  );
}
