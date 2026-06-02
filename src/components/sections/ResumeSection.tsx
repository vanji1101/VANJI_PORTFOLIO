import { motion } from "framer-motion";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { fadeIn } from "../../utils/motion";

const ResumeSection = () => {
  return (
    <>
      <Header useMotion={true} p="Access my professional summary" h2="Resume." />

      <div className="mt-12 w-full flex justify-center">
        <motion.div
          variants={fadeIn("up", "spring", 0.2, 0.75)}
          className="bg-tertiary w-full max-w-4xl p-6 sm:p-8 rounded-2xl border border-secondary/10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-card hover:border-[#915EFF]/50 transition duration-300"
        >
          <div className="flex-1">
            <h3 className="text-white text-[22px] font-bold">
              Looking for an AI Engineer or Data Analyst?
            </h3>
            <p className="text-secondary mt-3 text-[15px] leading-relaxed">
              Download my complete resume to review my academic details, certifications, hands-on internships, and project contributions.
            </p>
          </div>

          <div className="shrink-0">
            {/* Comment: Change resume path "/resume/vanji_resume.pdf" below if needed */}
            <a
              href="/resume/vanji_resume.pdf"
              download
              className="rounded-xl bg-[#915EFF] hover:bg-[#804dee] text-white font-bold py-4 px-8 text-center text-[16px] inline-flex items-center gap-3 transition duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-[#915eff]/20 hover:shadow-[#915eff]/40"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
              </svg>
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(ResumeSection, "resume");
