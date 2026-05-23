import { motion } from "framer-motion";
import { education } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { fadeIn } from "../../utils/motion";

interface IEducationCard {
  degree: string;
  institution: string;
  details: string;
  year: string;
  index: number;
}

const EducationCard: React.FC<IEducationCard> = ({
  degree,
  institution,
  details,
  year,
  index,
}) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.25, 0.75)}
    className="bg-tertiary p-6 sm:p-8 rounded-2xl border border-secondary/10 hover:border-[#915EFF]/50 transition duration-300 w-full flex flex-col justify-between shadow-card hover:scale-[1.01]"
  >
    <div>
      <div className="flex justify-between items-start gap-4 flex-wrap">
        <div>
          <h3 className="text-white text-[22px] font-bold leading-tight">{degree}</h3>
          <p className="text-[#915EFF] text-[16px] font-semibold mt-1">{institution}</p>
        </div>
        <span className="text-[14px] font-bold text-secondary bg-black-100 px-4 py-2 rounded-full border border-secondary/5">
          {year}
        </span>
      </div>
      <p className="text-secondary mt-4 text-[15px] leading-relaxed">
        {details}
      </p>
    </div>
  </motion.div>
);

const Education = () => {
  return (
    <>
      <Header useMotion={true} p="My academic background" h2="Education." />

      <div className="mt-12 flex flex-col gap-6">
        {education.map((edu, index) => (
          <EducationCard key={index} index={index} {...edu} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Education, "education");
