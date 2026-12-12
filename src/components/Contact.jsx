import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Copy, Check, MessageCircle, Instagram } from "lucide-react";
import { budgets, campaignTypes, creator } from "../portfolioData";

const input = "mt-1.5 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 outline-none transition focus:border-coral focus:ring-4 focus:ring-coral/15";

export default function Contact() {
  const [form, setForm] = useState({ name: "", company: "", type: campaignTypes[0], budget: budgets[1], message: "" });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [kitNote, setKitNote] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const copy = async () => {
    try { await navigator.clipboard.writeText(creator.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked: the address stays visible to copy by hand */ }
  };
  const submit = (e) => {
    e.preventDefault();
    // TODO: send to your backend / Formspree / EmailJS. This opens the visitor's email app as a working fallback.
    const body = `Name: ${form.name}\nCompany: ${form.company}\nCampaign: ${form.type}\nBudget: ${form.budget}\n\n${form.message}`;
    window.location.href = `mailto:${creator.email}?subject=${encodeURIComponent("Collab inquiry from " + form.name)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-[2rem] p-7 shadow-[0_30px_80px_-30px_rgba(255,94,91,.35)] md:grid-cols-[0.9fr_1.1fr] md:p-12"
        style={{ background: "linear-gradient(135deg,#FFFFFF,#F3E8FF)" }}>
        <div>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">Let's make something people remember.</h2>
          <p className="mt-4 max-w-sm text-lg text-charcoal/75">Have an idea? Let's talk about it.</p>
          <a href={creator.mediaKit || "#contact"} target="_blank" rel="noreferrer"
            onClick={(e) => { if (!creator.mediaKit) { e.preventDefault(); setKitNote(true); } }}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 font-bold text-ivory transition hover:scale-105">
            <Download size={18} /> Download Media Kit (PDF)
          </a>
          {kitNote && <p role="status" className="mt-3 text-sm text-charcoal/70">The media kit link isn’t set yet. Add it as mediaKit in portfolioData.js.</p>}
          <div className="mt-6 space-y-3">
            <button onClick={copy} className="flex items-center gap-2 font-medium hover:text-coral" aria-live="polite">
              {copied ? <Check size={18} color="#FFB703" strokeWidth={3} /> : <Copy size={18} />}
              {copied ? "Email copied" : creator.email}
            </button>
            <a href={`https://wa.me/${creator.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-medium hover:text-coral"><MessageCircle size={18} /> Message on WhatsApp</a>
            <a href={creator.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-medium hover:text-coral"><Instagram size={18} /> DM on Instagram</a>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="ok" role="status" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="self-start rounded-3xl bg-white p-8 shadow-xl">
              <h3 className="font-display text-2xl font-bold">Thanks, {form.name.split(" ")[0] || "friend"}.</h3>
              <p className="mt-2 text-charcoal/75">Your email app should have opened with the details. If not, copy my address on the left and send it there.</p>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={submit} exit={{ opacity: 0 }} className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-bold">Name<input required className={input} value={form.name} onChange={set("name")} /></label>
              <label className="text-sm font-bold">Brand / Company<input required className={input} value={form.company} onChange={set("company")} /></label>
              <label className="text-sm font-bold">Campaign type
                <select className={input} value={form.type} onChange={set("type")}>{campaignTypes.map((o) => <option key={o}>{o}</option>)}</select></label>
              <label className="text-sm font-bold">Budget range
                <select className={input} value={form.budget} onChange={set("budget")}>{budgets.map((o) => <option key={o}>{o}</option>)}</select></label>
              <label className="text-sm font-bold sm:col-span-2">Message
                <textarea required rows={4} className={input} value={form.message} onChange={set("message")} /></label>
              <button className="rounded-full bg-coral px-7 py-4 font-bold text-white shadow-lg shadow-coral/30 transition hover:scale-[1.02] sm:col-span-2">Send inquiry</button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
