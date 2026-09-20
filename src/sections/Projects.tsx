import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

import { ProjectModal } from "@/components/ProjectModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { projects, type Project } from "@/data/portfolio";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? projects : projects.slice(0, 1);

  return (
    <section id="projects" className="scroll-mt-20 border-t border-ink/20 sm:scroll-mt-24">
      <div className="mx-auto max-w-5xl px-4 py-12 min-[400px]:px-5 sm:px-8 sm:py-16">
        <Reveal>
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Selected work
          </h2>
        </Reveal>

        <div className="mt-6 space-y-6 sm:mt-8 sm:space-y-8">
          <AnimatePresence initial={false}>
            {visible.map((p) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className={
                  p.image
                    ? "grid gap-5 border border-ink/20 bg-card p-4 min-[400px]:p-5 sm:gap-6 sm:p-6 md:grid-cols-[240px_1fr] md:gap-8 lg:grid-cols-[280px_1fr]"
                    : "grid gap-5 border border-ink/20 bg-card p-4 min-[400px]:p-5 sm:gap-6 sm:p-6"
                }
              >
                {p.image && (
                  <button
                    onClick={() => setSelected(p)}
                    className="block w-full cursor-pointer overflow-hidden border border-ink/15"
                    aria-label={`View ${p.title}`}
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </button>
                )}

                <div className="flex min-w-0 flex-col justify-center">
                  <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-ink/50 min-[400px]:text-[11px]">
                    {p.tagline} · {p.year}
                  </p>
                  <h3 className="mt-2 break-words font-display text-2xl leading-tight text-ink min-[400px]:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    {p.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.slice(0, 4).map((t) => (
                      <Badge key={t} variant="secondary">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                    <Button size="sm" onClick={() => setSelected(p)}>
                      Details
                    </Button>
                    {p.qr ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelected(p)}
                      >
                        Scan QR
                        <ArrowUpRight />
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" asChild>
                        <a href={p.demo} target="_blank" rel="noreferrer">
                          Live
                          <ArrowUpRight />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-center sm:mt-8">
          <Button
            variant="outline"
            onClick={() => setExpanded((v) => !v)}
            className="w-full min-[420px]:w-auto"
          >
            {expanded ? (
              <>
                Show less
                <ChevronUp />
              </>
            ) : (
              <>
                View more
                <ChevronDown />
              </>
            )}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
