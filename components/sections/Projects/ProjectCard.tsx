"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Building2, Calendar, ChevronDown } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export type ProjectCardLabels = {
  view: string;
  privateNote: string;
  caseStudy: string;
  hideCaseStudy: string;
  problem: string;
  approach: string;
  result: string;
};

type Props = Project & { lang: string; labels: ProjectCardLabels };

export default function ProjectCard({
  title,
  titleVi,
  description,
  descriptionVi,
  bullets,
  bulletsVi,
  tech,
  icon: Icon,
  link,
  company,
  period,
  role,
  roleVi,
  caseStudy: caseStudyData,
  type,
  lang,
  labels,
}: Props) {
  const displayTitle = lang === "vi" ? titleVi : title;
  const displayDesc = lang === "vi" ? descriptionVi : description;
  const displayBullets = lang === "vi" ? bulletsVi : bullets;
  const displayRole = lang === "vi" ? roleVi : role;

  const cardRef = useRef<HTMLDivElement>(null);
  const [showCaseStudy, setShowCaseStudy] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, visible: false });

  const caseStudy = caseStudyData
    ? {
        problem: lang === "vi" ? caseStudyData.problemVi : caseStudyData.problem,
        approach:
          lang === "vi" ? caseStudyData.approachVi : caseStudyData.approach,
        result: lang === "vi" ? caseStudyData.resultVi : caseStudyData.result,
      }
    : null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() =>
        setSpotlight((current) => ({ ...current, visible: false }))
      }
      className="relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-700"
    >
      {/* Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spotlight.visible ? 1 : 0,
          background: spotlight.visible
            ? `radial-gradient(300px circle at ${spotlight.x}px ${spotlight.y}px, rgba(99,102,241,0.10), transparent 70%)`
            : "none",
        }}
      />

      {/* Title + icon */}
      <div className="relative flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500 dark:bg-indigo-900/30">
          <Icon size={20} />
        </div>
        <div>
          <h3 className="text-base font-semibold leading-snug text-gray-900 dark:text-gray-100">
            {displayTitle}
          </h3>
          {displayRole && (
            <p className="mt-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
              {displayRole}
            </p>
          )}
        </div>
      </div>

      {/* Company + period */}
      {(company || period) && (
        <div className="relative flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400">
          {company && (
            <span className="flex items-center gap-1">
              <Building2 size={12} />
              {company}
            </span>
          )}
          {period && (
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              {period}
            </span>
          )}
        </div>
      )}

      {/* Description */}
      <p className="relative text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        {displayDesc}
      </p>

      {/* Bullets */}
      {displayBullets.length > 0 && (
        <ul className="relative space-y-1.5">
          {displayBullets.map((bullet, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
            >
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-400" />
              {bullet}
            </li>
          ))}
        </ul>
      )}

      {/* Case study */}
      {caseStudy && (
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowCaseStudy((current) => !current)}
            aria-expanded={showCaseStudy}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            {showCaseStudy ? labels.hideCaseStudy : labels.caseStudy}
            <ChevronDown
              size={14}
              className={cn(
                "transition-transform",
                showCaseStudy && "rotate-180"
              )}
            />
          </button>

          <AnimatePresence initial={false}>
            {showCaseStudy && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-3 space-y-3 rounded-xl bg-gray-50 p-4 dark:bg-gray-800/50">
                  {[
                    { label: labels.problem, text: caseStudy.problem },
                    { label: labels.approach, text: caseStudy.approach },
                    { label: labels.result, text: caseStudy.result },
                  ].map((section) => (
                    <div key={section.label}>
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-indigo-500 dark:text-indigo-400">
                        {section.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                        {section.text}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Tech tags */}
      <div className="relative mt-auto flex flex-wrap gap-2">
        {tech.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-xs text-indigo-600 dark:border-gray-700 dark:bg-gray-800 dark:text-indigo-300"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Link / private note */}
      {link ? (
        <Link
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-fit cursor-pointer text-sm font-medium text-indigo-500 transition hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          {labels.view}
        </Link>
      ) : (
        type === "work" && (
          <p className="relative text-xs text-gray-500 dark:text-gray-400">
            {labels.privateNote}
          </p>
        )
      )}
    </div>
  );
}
