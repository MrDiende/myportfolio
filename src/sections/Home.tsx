import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

import portrait from "@/assets/portrait-mendoza.jpg";
import { Button } from "@/components/ui/button";
import { personal, resume } from "@/data/portfolio";
import { scrollToSection } from "@/types";

export function Home() {
  return (
    <section id="home" className="scroll-mt-20 sm:scroll-mt-24">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-8 px-4 pb-12 pt-10 min-[400px]:px-5 sm:gap-10 sm:px-8 sm:pb-16 sm:pt-12 md:grid-cols-2 lg:pt-20">
        <div className="min-w-0">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="break-words font-display text-[clamp(2.9rem,13vw,4.25rem)] leading-[1.02] tracking-tight text-ink sm:text-7xl"
          >
            Mendoza
            <br />
            <span className="italic font-light">Aldrin</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-4 max-w-sm text-sm leading-relaxed text-ink/70 min-[400px]:mt-5 min-[400px]:text-[15px]"
          >
            {personal.role}. I build clean, fast web apps.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-6 flex flex-col gap-3 min-[420px]:mt-7"
          >
            <Button
              onClick={() => scrollToSection("projects")}
              className="w-full min-[420px]:w-64"
            >
              View work
              <ArrowRight />
            </Button>
            <Button asChild variant="outline" className="w-full min-[420px]:w-64">
              <a href={resume.file} download={resume.fileName}>
                <Download />
                Resume
              </a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto w-full max-w-[280px] min-[400px]:max-w-[340px] sm:max-w-[380px]"
        >
          <div className="overflow-hidden border border-ink/25">
            <img
              src={portrait}
              alt={personal.name}
              className="aspect-[4/5] h-auto w-full object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
