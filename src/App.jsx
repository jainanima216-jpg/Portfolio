import { useState, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import RibbonIntro from "./components/RibbonIntro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WorkGallery from "./components/WorkGallery";
import Process from "./components/Process";
import Contact from "./components/Contact";
import { creator } from "./portfolioData";
import "./index.css";

export default function App() {
  const [entered, setEntered] = useState(false);
  const done = useCallback(() => setEntered(true), []);
  return (
    <MotionConfig reducedMotion="user">
      {!entered && <RibbonIntro onDone={done} />}
      <Navbar />
      <main>
        <Hero /><About /><Services /><WorkGallery /><Process /><Contact />
      </main>
      <footer className="px-5 pb-10 text-center text-sm text-charcoal/60">© {new Date().getFullYear()} {creator.name}</footer>
    </MotionConfig>
  );
}