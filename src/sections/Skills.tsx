import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { skillGroups } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-ink/20 sm:scroll-mt-24">
      <div className="mx-auto max-w-5xl px-4 py-12 min-[400px]:px-5 sm:px-8 sm:py-16">
        <Reveal>
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Skills</h2>
        </Reveal>

        <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 sm:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.id} delay={gi * 0.06} className="min-w-0">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
                {g.label}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
                {g.skills.map((s) => (
                  <Badge key={s} variant="secondary">
                    {s}
                  </Badge>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
