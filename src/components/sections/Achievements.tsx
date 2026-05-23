import { motion } from "framer-motion";
import { achievements } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { fadeIn } from "../../utils/motion";

interface IAchievementCard {
  title: string;
  description: string;
  index: number;
}

const AchievementCard: React.FC<IAchievementCard> = ({
  title,
  description,
  index,
}) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.2, 0.75)}
    className="bg-tertiary p-6 rounded-2xl border border-secondary/10 hover:border-[#915EFF]/50 transition duration-300 w-full hover:scale-[1.03] shadow-md flex gap-4"
  >
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#915EFF]/10 text-[#915EFF]">
      <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    </div>
    <div>
      <h3 className="text-white text-[18px] font-bold leading-snug">{title}</h3>
      <p className="text-secondary text-[14px] mt-2 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const Achievements = () => {
  return (
    <>
      <Header useMotion={true} p="My hackathons and participations" h2="Achievements." />

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((ach, index) => (
          <AchievementCard key={index} index={index} {...ach} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Achievements, "achievements");
