import React from "react";
import { motion } from "framer-motion";

import { experiences } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { TExperience } from "../../types";
import { config } from "../../constants/config";

/* ─── Semantic SVG icons ─────────────────────────────────────────────── */
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M12 2l7 3v5c0 5.25-3.5 9.74-7 11-3.5-1.26-7-5.75-7-11V5l7-3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
  </svg>
);

const BrainIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M9.5 2a3.5 3.5 0 00-3 5.25A3.5 3.5 0 004 10.5c0 1.08.49 2.04 1.26 2.69A3.5 3.5 0 008 16.5V21h3v-4.5M14.5 2a3.5 3.5 0 013 5.25A3.5 3.5 0 0120 10.5c0 1.08-.49 2.04-1.26 2.69A3.5 3.5 0 0116 16.5V21h-3v-4.5M9.5 12h5" />
  </svg>
);

const CodeIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 6L3 12l5 6M16 6l5 6-5 6M14 4l-4 16" />
  </svg>
);

const iconMap: Record<string, React.ReactNode> = {
  "Ethical Hacking Virtual Internship": <ShieldIcon />,
  "AI Intern": <BrainIcon />,
  "Advanced Diploma in Python Programming": <CodeIcon />,
};

const accentMap: Record<string, string> = {
  "Ethical Hacking Virtual Internship": "#915EFF",
  "AI Intern": "#00cea8",
  "Advanced Diploma in Python Programming": "#38ef7d",
};

const iconBgMap: Record<string, string> = {
  "Ethical Hacking Virtual Internship": "#1a1f3c",
  "AI Intern": "#0f2027",
  "Advanced Diploma in Python Programming": "#1a2a1a",
};

/* ─── Card content (shared between left and right) ───────────────────── */
const CardContent: React.FC<{ experience: TExperience; accent: string }> = ({
  experience,
  accent,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.05 }}
    transition={{ duration: 0.5 }}
    className="experience-card bg-[#1d1836] rounded-xl p-6 shadow-xl w-full"
    style={{ borderTop: `3px solid ${accent}` }}
  >
    <h3 className="experience-title text-white text-[20px] font-bold leading-snug">
      {experience.title}
    </h3>
    <p className="experience-company text-[14px] font-semibold mt-1 mb-4" style={{ color: accent }}>
      {experience.companyName}
    </p>
    <ul className="list-disc ml-5 space-y-2">
      {experience.points.map((point, i) => (
        <li key={i} className="experience-point text-white-100 text-[14px] leading-relaxed pl-1">
          {point}
        </li>
      ))}
    </ul>
  </motion.div>
);

/* ─── Single timeline item ───────────────────────────────────────────── */
const TimelineItem: React.FC<{ experience: TExperience; index: number }> = ({
  experience,
  index,
}) => {
  const accent = accentMap[experience.title] ?? "#915EFF";
  const iconBg = iconBgMap[experience.title] ?? "#1d1836";
  const IconEl = iconMap[experience.title] ?? <ShieldIcon />;
  const isLeft = index % 2 === 0; // even → card on right; odd → card on left

  /* ── Icon circle ─── */
  const IconCircle = (
    <div
      className="relative z-10 flex-shrink-0 flex items-center justify-center
                 w-[52px] h-[52px] lg:w-[60px] lg:h-[60px] rounded-full"
      style={{
        background: iconBg,
        color: accent,
        boxShadow: `0 0 0 3px ${accent}55, 0 4px 12px rgba(0,0,0,0.35)`,
      }}
    >
      <span style={{ color: accent }}>{IconEl}</span>
    </div>
  );

  /* ── Date badge ─── */
  const DateBadge = (
    <p
      className="experience-date text-[14px] lg:text-[15px] font-semibold
                 text-white/70 whitespace-nowrap"
    >
      {experience.date}
    </p>
  );

  return (
    <>
      {/* ── DESKTOP: alternating two-column layout (lg+) ────────────────── */}
      <div className="hidden lg:flex items-start w-full gap-0">

        {/* Left slot — 50% minus half icon width */}
        <div className="flex flex-col items-end justify-start" style={{ width: "calc(50% - 30px)" }}>
          {isLeft ? (
            /* Even: date on left */
            <div className="pr-10 pt-[18px]">{DateBadge}</div>
          ) : (
            /* Odd: card on left, arrow points → right */
            <div className="pr-10 relative w-full">
              <CardContent experience={experience} accent={accent} />
              {/* Arrow → right */}
              <div
                className="absolute top-[22px] -right-[10px] w-0 h-0"
                style={{
                  borderTop: "9px solid transparent",
                  borderBottom: "9px solid transparent",
                  borderLeft: `10px solid #1d1836`,
                }}
              />
            </div>
          )}
        </div>

        {/* Center: icon exactly 60px wide */}
        <div className="flex-shrink-0 w-[60px] flex justify-center">
          {IconCircle}
        </div>

        {/* Right slot — 50% minus half icon width */}
        <div className="flex flex-col items-start justify-start" style={{ width: "calc(50% - 30px)" }}>
          {isLeft ? (
            /* Even: card on right, arrow points ← left */
            <div className="pl-10 relative w-full">
              {/* Arrow ← left */}
              <div
                className="absolute top-[22px] -left-[10px] w-0 h-0"
                style={{
                  borderTop: "9px solid transparent",
                  borderBottom: "9px solid transparent",
                  borderRight: `10px solid #1d1836`,
                }}
              />
              <CardContent experience={experience} accent={accent} />
            </div>
          ) : (
            /* Odd: date on right */
            <div className="pl-10 pt-[18px]">{DateBadge}</div>
          )}
        </div>
      </div>

      {/* ── MOBILE / TABLET: single-column left-aligned layout (<lg) ─────── */}
      <div className="flex lg:hidden items-start gap-4">
        {/* Icon */}
        <div className="flex-shrink-0">{IconCircle}</div>

        {/* Card + date stacked */}
        <div className="flex-1 min-w-0">
          <p className="experience-date text-[13px] font-semibold text-white/60 mb-2">
            {experience.date}
          </p>
          <CardContent experience={experience} accent={accent} />
        </div>
      </div>
    </>
  );
};

/* ─── Section ────────────────────────────────────────────────────────── */
const Experience = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.experience} />

      <div className="mt-16 relative max-w-5xl mx-auto">

        {/* ── Center vertical line — desktop only ── */}
        <div
          className="hidden lg:block absolute top-0 bottom-0 w-[2px] left-1/2 -translate-x-1/2"
          style={{
            background: "linear-gradient(to bottom, rgba(145,94,255,0.1), rgba(145,94,255,0.5) 20%, rgba(145,94,255,0.5) 80%, rgba(145,94,255,0.1))",
          }}
        />

        {/* ── Left vertical line — mobile only ── */}
        <div
          className="lg:hidden absolute top-0 bottom-0 w-[2px]"
          style={{
            left: "26px",
            background: "linear-gradient(to bottom, rgba(145,94,255,0.1), rgba(145,94,255,0.45) 20%, rgba(145,94,255,0.45) 80%, rgba(145,94,255,0.1))",
          }}
        />

        {/* ── Timeline items ── */}
        <div className="flex flex-col gap-10 lg:gap-14 relative">
          {experiences.map((exp, i) => (
            <TimelineItem key={i} experience={exp} index={i} />
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
