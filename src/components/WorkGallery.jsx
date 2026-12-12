import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, Check } from "lucide-react";
import { categories, projects } from "../portfolioData";
import { go } from "./Navbar";

const Badge = ({ children, dark }) => (
  <span className={`rounded-full px-3 py-1 text-xs font-bold ${dark ? "bg-charcoal text-ivory" : "bg-white/90 text-charcoal"}`}>{children}</span>
);

function Preview({ p, onClose }) {
  useEffect(() => {
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-charcoal/50 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0 }}
        className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white md:grid-cols-[250px_1fr]">
        <div className="relative grid min-h-[240px] place-items-center overflow-hidden md:aspect-[9/16]" style={{ background: p.cover }}>
  {p.videoUrl ? (
    <video
      src={p.videoUrl}
      controls
      playsInline
      className="absolute inset-0 h-full w-full object-cover"
    />
  ) : p.imageUrl ? (
  <img
    src={p.imageUrl}
    alt={p.title}
    className="absolute inset-0 h-full w-full object-cover"
  />
  ) : (
    <span className="grid h-16 w-16 place-items-center rounded-full bg-white/85">
      <Play size={26} fill="#1E1B18" />
    </span>
  )}
</div>
        <div className="p-7">
          <button onClick={onClose} aria-label="Close preview" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-lavender"><X size={18} /></button>
          <p className="text-sm font-medium text-coral">{p.category}</p>
          <h3 className="mt-1 pr-10 font-display text-3xl font-bold">{p.title}</h3>
          <div className="mt-3 flex gap-2"><Badge dark>{p.views}</Badge><Badge dark>{p.metric}</Badge></div>
          <h4 className="mt-6 font-display text-lg font-bold">Campaign goal</h4><p className="text-charcoal/75">{p.goal}</p>
          <h4 className="mt-4 font-display text-lg font-bold">Creative hook</h4><p className="text-charcoal/75">{p.hook}</p>
          <h4 className="mt-4 font-display text-lg font-bold">Deliverables</h4>
          <ul className="mt-1 space-y-1">{p.deliverables.map((d) => <li key={d} className="flex items-center gap-2"><Check size={16} color="#FFB703" strokeWidth={3} />{d}</li>)}</ul>
          <button onClick={() => { onClose(); setTimeout(() => go("contact"), 200); }}
            className="mt-7 rounded-full bg-coral px-6 py-3 font-bold text-white">Book a similar campaign</button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function WorkGallery() {
  const [tab, setTab] = useState("All");
  const [open, setOpen] = useState(null);
  const list = tab === "All" ? projects : projects.filter((p) => p.category === tab);
  return (
    <section id="work" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl font-bold sm:text-5xl">Selected work</h2>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={tab === c} onClick={() => setTab(c)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${tab === c ? "bg-charcoal text-ivory" : "bg-white text-charcoal shadow hover:bg-lavender"}`}>{c}</button>
          ))}
        </div>
        <motion.div layout className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.button key={p.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -6 }} onClick={() => setOpen(p)} aria-label={`Open ${p.title}`}
                className="relative aspect-[9/16] overflow-hidden rounded-3xl text-left shadow-[0_14px_44px_-18px_rgba(30,27,24,.3)]" style={{ background: p.cover }}>
                <span className="absolute left-3 top-3"><Badge>{p.category}</Badge></span>
                <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/80 backdrop-blur"><Play size={22} fill="#1E1B18" /></span>
                <span className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/85 p-3 backdrop-blur">
                  <span className="block font-display text-lg font-bold leading-tight">{p.title}</span>
                  <span className="mt-2 flex flex-wrap gap-1.5"><Badge dark>{p.views}</Badge><Badge dark>{p.metric}</Badge></span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>{open && <Preview p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
