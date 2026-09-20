import { useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Download, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { resume } from "@/data/portfolio";
import { scrollToSection, sectionMeta, sectionOrder, type Section } from "@/types";
import { cn } from "@/utils/cn";

function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display font-medium leading-none tracking-tight text-ink",
        className
      )}
      aria-hidden="true"
    >
      A<span className="mx-[2px] font-light italic text-ink/50">/</span>M
    </span>
  );
}

export function Navbar() {
  const [active, setActive] = useState<Section>("home");
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      let current: Section = "home";
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: Section) => {
    scrollToSection(id);
    setOpen(false);
  };

  return (
    <motion.header
      // drops in on load / refresh
      initial={{ y: reduce ? 0 : -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.21, 0.65, 0.35, 1] }}
      className="sticky top-0 z-50 border-b border-ink/20 bg-paper/90 backdrop-blur-md"
    >
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-3 px-4 min-[400px]:h-16 min-[400px]:px-5 sm:px-8">
        <button
          onClick={() => go("home")}
          className="shrink-0 cursor-pointer"
          aria-label="Mendoza Aldrin — back to top"
        >
          <Logo className="text-[22px] min-[400px]:text-2xl" />
        </button>

        <div className="hidden items-center gap-4 md:flex lg:gap-6">
          {sectionOrder
            .filter((s) => s !== "home")
            .map((s) => (
              <button
                key={s}
                onClick={() => go(s)}
                className={cn(
                  "cursor-pointer whitespace-nowrap text-sm transition-colors",
                  active === s
                    ? "text-ink underline underline-offset-8"
                    : "text-ink/60 hover:text-ink"
                )}
              >
                {sectionMeta[s].label}
              </button>
            ))}
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="shrink-0 md:hidden">
            <Button variant="outline" size="icon" aria-label="Open menu">
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[85vw] max-w-72 overflow-y-auto border-l border-ink/20 bg-paper"
          >
            <SheetHeader>
              <SheetTitle className="text-left">
                <Logo className="text-xl min-[400px]:text-2xl" />
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col">
              {sectionOrder.map((s, i) => (
                <button
                  key={s}
                  onClick={() => go(s)}
                  style={{ "--i": i } as CSSProperties}
                  className={cn(
                    "sheet-item cursor-pointer border-b border-ink/15 py-3.5 text-left font-display text-lg transition-colors duration-200 min-[400px]:py-4 min-[400px]:text-xl",
                    active === s ? "text-ink" : "text-ink/60 hover:text-ink"
                  )}
                >
                  {sectionMeta[s].label}
                </button>
              ))}
            </nav>

            <Button
              asChild
              variant="outline"
              className="sheet-item mt-6 w-full"
              style={{ "--i": sectionOrder.length } as CSSProperties}
            >
              <a
                href={resume.file}
                download={resume.fileName}
                onClick={() => setOpen(false)}
              >
                <Download />
                Resume
              </a>
            </Button>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}
