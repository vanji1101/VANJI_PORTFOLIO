import React, { useState, useEffect } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { github } from "../../assets";
import { SectionWrapper } from "../../hoc";
import { projects } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TProject } from "../../types";

const ProjectCard: React.FC<{ index: number } & TProject> = ({
  index,
  name,
  description,
  features,
  tags,
  image,
  sourceCodeLink,
  demoLink,
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 640px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <motion.div
      {...(isMobile
        ? {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.05 },
            transition: { duration: 0.5, delay: index * 0.1 },
          }
        : {
            variants: fadeIn("up", "spring", index * 0.5, 0.75),
          })}
      className="w-full max-w-sm mx-auto flex flex-col h-full"
    >
      <Tilt
        glareEnable={!isMobile}
        tiltEnable={!isMobile}
        tiltMaxAngleX={15}
        tiltMaxAngleY={15}
        glareColor="#aaa6c3"
        style={{ height: "100%", display: "flex", flexDirection: "column" }}
        className="flex flex-col flex-grow"
      >
        <div className="bg-tertiary w-full rounded-2xl p-5 flex flex-col flex-grow h-full border border-secondary/10 hover:border-[#915EFF]/50 transition duration-300">
          <div className="flex flex-col flex-grow">
            <div className="relative h-[200px] w-full">
              {/* Comment: Replace image src below with actual project screenshots later */}
              <img
                src={image}
                alt={name}
                className="h-full w-full rounded-2xl object-cover"
              />
              <div className="card-img_hover absolute inset-0 m-3 flex justify-end">
                <div
                  onClick={() => window.open(sourceCodeLink, "_blank")}
                  className="black-gradient flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-secondary/20 hover:scale-110 transition duration-200"
                  title="Source Code"
                >
                  <img
                    src={github}
                    alt="github"
                    className="h-1/2 w-1/2 object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-[20px] font-bold text-white leading-snug">{name}</h3>
              <p className="text-secondary mt-2 text-[14px] leading-relaxed">{description}</p>

              {/* Key Features List */}
              <div className="mt-4">
                <span className="text-[12px] font-bold uppercase tracking-wider text-[#915EFF]">Key Features:</span>
                <ul className="mt-2 list-disc pl-4 space-y-1">
                  {features.map((feat, idx) => (
                    <li key={idx} className="text-white-100 text-[13px] tracking-wide">
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-4">
            {/* Tech Stack Badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <p key={tag.name} className={`text-[12px] font-semibold ${tag.color}`}>
                  #{tag.name}
                </p>
              ))}
            </div>

            {/* View Project & GitHub Buttons */}
            <div className="mt-5 flex items-center gap-3">
              {/* Comment: Replace demoLink and sourceCodeLink references below when links become available */}
              <a
                href={demoLink}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-lg bg-[#915EFF] py-2 text-center text-[14px] font-bold text-white transition duration-200 hover:bg-[#804dee]"
              >
                View Project
              </a>
              <a
                href={sourceCodeLink}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-lg border border-secondary py-2 text-center text-[14px] font-bold text-secondary transition duration-200 hover:border-white hover:text-white"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 640px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <>
      <Header useMotion={true} {...config.sections.works} />

      <div className="flex w-full">
        {isMobile ? (
          <p className="text-secondary mt-3 max-w-3xl text-[17px] leading-[30px]">
            {config.sections.works.content}
          </p>
        ) : (
          <motion.p
            variants={fadeIn("", "", 0.1, 1)}
            className="text-secondary mt-3 max-w-3xl text-[17px] leading-[30px]"
          >
            {config.sections.works.content}
          </motion.p>
        )}
      </div>

      <div className="mt-12 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch w-full">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");

