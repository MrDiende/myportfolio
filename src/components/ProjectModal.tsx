import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/data/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/70 p-0 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto border border-ink/25 bg-paper sm:max-h-[90vh]"
      >
        {project.image ? (
          <div className="relative">
            <img
              src={project.image}
              alt={project.title}
              className="aspect-video h-auto w-full object-cover"
            />
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center bg-paper text-ink transition-colors hover:bg-ink hover:text-paper sm:right-4 sm:top-4"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex justify-end p-4 pb-0 sm:p-6 sm:pb-0">
            <button
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-ink/20 bg-paper text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="p-5 min-[400px]:p-6 sm:p-8">
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-ink/50 min-[400px]:text-[11px]">
            {project.tagline} · {project.year}
          </p>
          <h3 className="mt-2 break-words font-display text-3xl leading-tight text-ink min-[400px]:text-4xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/70 min-[400px]:text-[15px]">
            {project.description}
          </p>

          <ul className="mt-5 space-y-2 border-t border-ink/15 pt-5">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                <span className="shrink-0 text-ink/40">—</span>
                <span className="min-w-0">{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>

          {project.qr && (
            <div className="mt-6 flex flex-col items-center gap-4 border border-ink/15 bg-card px-4 py-5 text-center min-[400px]:px-6 min-[400px]:py-6 sm:flex-row sm:gap-6 sm:text-left">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&color=1B1812&bgcolor=ECE7D9&data=${encodeURIComponent(
                  project.demo
                )}`}
                alt={`QR code to install ${project.title}`}
                loading="lazy"
                className="h-32 w-32 shrink-0 border border-ink/20 min-[400px]:h-36 min-[400px]:w-36"
              />
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
                  Scan to install
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Point your Android phone camera at the code to download and
                  install {project.title}.
                </p>
              </div>
            </div>
          )}

          {!project.qr && (
            <div className="mt-6 flex flex-col gap-2.5 min-[420px]:flex-row sm:gap-3">
              <Button asChild className="w-full min-[420px]:w-auto">
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live
                  <ArrowUpRight />
                </a>
              </Button>
              <Button variant="outline" asChild className="w-full min-[420px]:w-auto">
                <a href={project.github} target="_blank" rel="noreferrer">
                  Code
                </a>
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
