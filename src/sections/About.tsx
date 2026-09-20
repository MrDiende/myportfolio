import { Reveal } from "@/components/Reveal";
import { personal } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-ink/20 sm:scroll-mt-24">
      <div className="mx-auto max-w-5xl px-4 py-12 min-[400px]:px-5 sm:px-8 sm:py-16">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">About</h2>
          <div className="mt-4 space-y-3 sm:mt-5">
            {personal.bio.map((p, i) => (
              <p
                key={i}
                className="text-sm leading-relaxed text-ink/70 min-[400px]:text-[15px]"
              >
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-8 max-w-2xl sm:mt-10">
          <div className="border-t border-ink/20">
            {[
              ["School", personal.school],
              ["Program", personal.program],
            ].map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[84px_1fr] gap-3 border-b border-ink/20 py-4 min-[400px]:grid-cols-[100px_1fr] sm:gap-4"
              >
                <span className="pt-0.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ink/50 min-[400px]:text-[11px]">
                  {label}
                </span>
                <span className="min-w-0 break-words text-sm font-medium leading-snug text-ink">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
