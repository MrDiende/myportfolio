import { motion, useReducedMotion } from "framer-motion";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { About } from "@/sections/About";
import { Contact } from "@/sections/Contact";
import { Home } from "@/sections/Home";
import { Projects } from "@/sections/Projects";
import { Skills } from "@/sections/Skills";

export default function App() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      // Plays on every load/refresh and softens the stacked section reveals.
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.45, ease: "easeOut" }}
      className="paper-grain min-h-screen bg-paper text-ink"
    >
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </motion.div>
  );
}
