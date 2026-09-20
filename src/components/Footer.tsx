import { ArrowUp } from "lucide-react";

import { personal } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-ink/20">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 min-[400px]:px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-8">
        <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ink/55 min-[400px]:text-[11px]">
          © {new Date().getFullYear()} {personal.name}
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex w-full cursor-pointer items-center justify-center gap-2 border border-ink/25 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper min-[400px]:w-fit"
        >
          Top
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
