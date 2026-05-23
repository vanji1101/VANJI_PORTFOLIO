import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { skills } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";

/* ── Short axis labels for each skill (matches constants order) ───────── */
const SHORT_LABELS: Record<string, string> = {
  "Python": "Python",
  "Machine Learning": "ML",
  "Cybersecurity": "Cyber",
  "Git & GitHub": "Git",
  "SQL": "SQL",
  "Flutter / App Development": "Flutter",
  "Data Science": "Data",
  "Problem Solving": "Problem",
};

/* ── Detect light-mode class on <body> and react to changes ─────────── */
function useIsLightMode() {
  const [isLight, setIsLight] = useState(
    () => document.body.classList.contains("light-mode")
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsLight(document.body.classList.contains("light-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return isLight;
}

/* ── Chart constants ─────────────────────────────────────────────────── */
const CHART_W = 460;
const CHART_H = 300;
const PAD_LEFT = 48;
const PAD_RIGHT = 12;
const PAD_TOP = 20;
const PAD_BOTTOM = 42;           // room for X labels
const PLOT_W = CHART_W - PAD_LEFT - PAD_RIGHT;
const PLOT_H = CHART_H - PAD_TOP - PAD_BOTTOM;
const BAR_COUNT = skills.length;
const BAR_W = Math.floor(PLOT_W / BAR_COUNT * 0.55);
const BAR_STEP = PLOT_W / BAR_COUNT;
const Y_LEVELS = [0, 25, 50, 75, 100];

const Skills = () => {
  const isLight = useIsLightMode();

  /* Colours derived from current theme */
  const gridColor   = isLight ? "rgba(15,23,42,0.10)"  : "rgba(255,255,255,0.08)";
  const axisColor   = isLight ? "rgba(15,23,42,0.25)"  : "rgba(255,255,255,0.18)";
  const labelColor  = isLight ? "#334155"               : "rgba(255,255,255,0.65)";
  const barStroke   = isLight ? "#7c3aed"               : "#915EFF";

  return (
    <>
      <Header useMotion={true} p="My technical proficiencies" h2="Skills." />

      <div className="mt-12 flex flex-col gap-10 lg:flex-row">

        {/* ── Left Column – Animated Progress Bars ──────────────────── */}
        <div className="flex-1 flex flex-col gap-5">
          <h3 className="text-[20px] font-bold text-white mb-1">
            Skill Proficiencies
          </h3>

          {skills.map((skill, index) => (
            <div key={skill.name} className="flex flex-col gap-[6px]">
              {/* Name + percentage row — never collapse */}
              <div className="flex items-center justify-between gap-3 text-[14px] font-semibold text-white-100 min-w-0">
                <span className="truncate">{skill.name}</span>
                <span className="flex-shrink-0 text-[#915EFF] tabular-nums">
                  {skill.percentage}%
                </span>
              </div>

              {/* Progress track */}
              <div className="w-full bg-[#151030] rounded-full h-[10px] border border-secondary/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: index * 0.06, ease: "easeOut" }}
                  className="bg-gradient-to-r from-[#00cea8] to-[#bf61ff] h-full rounded-full relative"
                >
                  <div className="absolute right-0 top-0 h-full w-2 bg-white blur-[2px]" />
                </motion.div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Right Column – SVG Bar Chart ──────────────────────────── */}
        <div className="flex-grow bg-tertiary rounded-2xl p-5 border border-secondary/10 flex flex-col gap-4">
          {/* Card header */}
          <div className="flex justify-between items-center">
            <h3 className="text-[18px] font-bold text-white">
              Skill Distribution Chart
            </h3>
            <span className="text-[11px] text-secondary font-semibold uppercase tracking-wider bg-black-100 px-3 py-1 rounded-full border border-secondary/5">
              Interactive
            </span>
          </div>

          {/* Responsive SVG wrapper */}
          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${CHART_W} ${CHART_H}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full"
              style={{ minWidth: 320, maxHeight: 340 }}
            >
              <defs>
                <linearGradient id="barGradientDark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#bf61ff" />
                  <stop offset="100%" stopColor="#804dee" stopOpacity="0.25" />
                </linearGradient>
                <linearGradient id="barGradientLight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.35" />
                </linearGradient>
              </defs>

              {/* ── Y-axis grid + labels ────────────────────────────── */}
              {Y_LEVELS.map((level) => {
                const y = PAD_TOP + PLOT_H - (level / 100) * PLOT_H;
                return (
                  <g key={level}>
                    <line
                      x1={PAD_LEFT} y1={y}
                      x2={CHART_W - PAD_RIGHT} y2={y}
                      stroke={level === 0 ? axisColor : gridColor}
                      strokeWidth={level === 0 ? 1.5 : 1}
                      strokeDasharray={level === 0 ? "none" : "4 4"}
                    />
                    <text
                      x={PAD_LEFT - 6}
                      y={y + 4}
                      fill={labelColor}
                      fontSize="10"
                      textAnchor="end"
                      fontFamily="Poppins, sans-serif"
                    >
                      {level}%
                    </text>
                  </g>
                );
              })}

              {/* Y-axis vertical line */}
              <line
                x1={PAD_LEFT} y1={PAD_TOP}
                x2={PAD_LEFT} y2={PAD_TOP + PLOT_H}
                stroke={axisColor}
                strokeWidth={1.5}
              />

              {/* ── Bars ────────────────────────────────────────────── */}
              {skills.map((skill, index) => {
                const cx   = PAD_LEFT + BAR_STEP * index + BAR_STEP / 2;
                const barX = cx - BAR_W / 2;
                const barH = (skill.percentage / 100) * PLOT_H;
                const barY = PAD_TOP + PLOT_H - barH;
                const xLabelY = PAD_TOP + PLOT_H + 16;
                const shortLabel = SHORT_LABELS[skill.name] ?? skill.name.split(" ")[0];

                return (
                  <g key={skill.name} className="group cursor-pointer">
                    {/* Hover highlight column */}
                    <rect
                      x={cx - BAR_STEP / 2}
                      y={PAD_TOP}
                      width={BAR_STEP}
                      height={PLOT_H}
                      fill="transparent"
                      className="hover:fill-white/5 transition duration-200"
                    />

                    {/* Animated bar */}
                    <motion.rect
                      initial={{ height: 0, y: PAD_TOP + PLOT_H }}
                      whileInView={{ height: barH, y: barY }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.07, ease: "easeOut" }}
                      x={barX}
                      width={BAR_W}
                      rx={4}
                      fill={isLight ? "url(#barGradientLight)" : "url(#barGradientDark)"}
                    />

                    {/* Hover glow outline */}
                    <rect
                      x={barX}
                      y={barY}
                      width={BAR_W}
                      height={barH}
                      rx={4}
                      fill="none"
                      stroke={barStroke}
                      strokeWidth={2}
                      className="opacity-0 group-hover:opacity-100 transition duration-200"
                    />

                    {/* Percentage tooltip on hover (above bar) */}
                    <text
                      x={cx}
                      y={barY - 5}
                      fill={barStroke}
                      fontSize="10"
                      fontWeight="bold"
                      textAnchor="middle"
                      fontFamily="Poppins, sans-serif"
                      className="opacity-0 group-hover:opacity-100 transition duration-200"
                    >
                      {skill.percentage}%
                    </text>

                    {/* X-axis label */}
                    <text
                      x={cx}
                      y={xLabelY}
                      fill={labelColor}
                      fontSize="9.5"
                      fontWeight="500"
                      textAnchor="middle"
                      fontFamily="Poppins, sans-serif"
                    >
                      {shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="text-secondary text-[12px] leading-relaxed text-center">
            Hover over bars to see exact competency levels.
          </p>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Skills, "skills");
