import { motion } from "framer-motion";
import { Video, Sparkles, Megaphone, TrendingUp, Check } from "lucide-react";
import { services } from "../portfolioData";

const icons = { Video, Sparkles, Megaphone, TrendingUp };

export default function Services() {
  return (
    <section id="services" className="px-5 py-24" style={{ background: "linear-gradient(180deg,#FFFDF9,#F3E8FF55 50%,#FFFDF9)" }}>
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl font-bold sm:text-5xl">What we can make together</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <motion.article key={s.title} whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex flex-col rounded-3xl bg-white p-7 shadow-[0_14px_44px_-18px_rgba(30,27,24,.22)]">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-lavender"><Icon size={22} color="#FF5E5B" /></div>
                <h3 className="mt-5 font-display text-2xl font-bold leading-tight">{s.title}</h3>
                <p className="mt-2 text-charcoal/70">{s.text}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {s.points.map((p) => <li key={p} className="flex items-center gap-2"><Check size={16} color="#FFB703" strokeWidth={3} />{p}</li>)}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
