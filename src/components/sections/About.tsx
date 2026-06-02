import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { services } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";

interface IServiceCard {
  index: number;
  title: string;
  icon: string;
}

const ServiceCard: React.FC<IServiceCard> = ({ index, title, icon }) => (
  <Tilt
    glareEnable
    tiltEnable
    tiltMaxAngleX={30}
    tiltMaxAngleY={30}
    glareColor="#aaa6c3"
  >
    <div className="max-w-[250px] w-full xs:w-[250px]">
      <motion.div
        variants={fadeIn("right", "spring", index * 0.5, 0.75)}
        className="green-pink-gradient shadow-card w-full rounded-[20px] p-[1px]"
      >
        <div className="bg-tertiary flex min-h-[280px] flex-col items-center justify-evenly rounded-[20px] px-12 py-5">
          <img
            src={icon}
            alt="web-development"
            className="h-16 w-16 object-contain"
          />

          <h3 className="text-center text-[20px] font-bold text-white">
            {title}
          </h3>
        </div>
      </motion.div>
    </div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.about} />

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="text-secondary mt-4 max-w-3xl text-[17px] leading-[30px]"
      >
        {config.sections.about.content}
      </motion.p>

      {/* Project Statistics Cards */}
      <div className="mt-12 grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { value: "4+", label: "Projects Completed" },
          { value: "5+", label: "Certifications" },
          { value: "3+", label: "Internship & Trainings" },
          { value: "8.2", label: "B.Tech CGPA" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            variants={fadeIn("up", "spring", i * 0.25, 0.75)}
            className="flex flex-col items-center justify-center rounded-2xl bg-tertiary p-6 border border-secondary/10 shadow-lg text-center hover:border-[#915EFF]/50 transition duration-300 hover:scale-105"
          >
            <span className="text-[36px] font-black text-[#915EFF]">{stat.value}</span>
            <span className="mt-2 text-[14px] font-semibold text-secondary uppercase tracking-wider">{stat.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 flex flex-wrap gap-10 max-sm:justify-center">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
