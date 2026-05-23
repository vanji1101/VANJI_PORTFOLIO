import { motion } from "framer-motion";
import { certifications } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { fadeIn } from "../../utils/motion";

interface ICertificationCard {
  title: string;
  issuer: string;
  credentialUrl: string;
  index: number;
}

const CertificationCard: React.FC<ICertificationCard> = ({
  title,
  issuer,
  credentialUrl,
  index,
}) => (
  <motion.div
    variants={fadeIn("right", "spring", index * 0.15, 0.75)}
    className="bg-tertiary p-6 rounded-2xl border border-secondary/10 hover:border-[#915EFF]/50 transition duration-300 w-full flex flex-col justify-between hover:scale-[1.03] shadow-md"
  >
    <div>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#915EFF]/10 text-[#915EFF] mb-4">
        <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
        </svg>
      </div>
      <h3 className="text-white text-[18px] font-bold leading-snug">{title}</h3>
      <p className="text-secondary text-[14px] font-semibold mt-2">{issuer}</p>
    </div>

    <div className="mt-5">
      {credentialUrl !== "#" ? (
        <a
          href={credentialUrl}
          target="_blank"
          rel="noreferrer"
          className="text-[14px] font-bold text-[#915EFF] hover:text-[#804dee] transition duration-200 inline-flex items-center gap-1"
        >
          View Credential &rarr;
        </a>
      ) : (
        <span className="text-[13px] text-secondary font-medium italic">
          Certificate course completed
        </span>
      )}
    </div>
  </motion.div>
);

const Certifications = () => {
  return (
    <>
      <Header useMotion={true} p="My learning path and qualifications" h2="Certifications." />

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <CertificationCard key={index} index={index} {...cert} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Certifications, "certifications");
