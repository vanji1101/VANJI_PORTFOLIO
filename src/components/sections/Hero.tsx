import { styles } from "../../constants/styles";
import { ComputersCanvas } from "../canvas";
import { config } from "../../constants/config";

const Hero = () => {
  return (
    <section className={`relative mx-auto min-h-[650px] sm:min-h-screen h-auto sm:h-screen w-full flex flex-col justify-center sm:block pt-[120px] sm:pt-0 pb-10 sm:pb-0`}>
      <div
        className={`relative sm:absolute inset-0 sm:top-[120px] top-0 mx-auto max-w-7xl ${styles.paddingX} flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-5 text-center sm:text-left w-full`}
      >
        <div className="mt-5 hidden sm:flex flex-col items-center justify-center">
          <div className="h-5 w-5 rounded-full bg-[#915EFF]" />
          <div className="violet-gradient h-40 w-1 sm:h-80" />
        </div>

        <div className="z-10 flex flex-col items-center sm:items-start">
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-[#915EFF]">{config.hero.name}</span>
          </h1>
          <p className={`${styles.heroSubText} text-white-100 mt-2 max-w-3xl`}>
            Junior AI Engineer <br />
            {config.hero.p[0]} {config.hero.p[1]}
          </p>

          {/* Social Media Icons */}
          <div className="mt-3 flex items-center gap-4 justify-center sm:justify-start">
            <a
              href="https://github.com/vanji1101"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary hover:bg-[#915EFF]/20 border border-secondary/35 text-white transition duration-300 hover:scale-110 shadow-md"
              title="GitHub Profile"
            >
              {/* Comment: Change this GitHub link if needed */}
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com/in/vanjinathan-u-6354ba354"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-tertiary hover:bg-[#915EFF]/20 border border-secondary/35 text-white transition duration-300 hover:scale-110 shadow-md"
              title="LinkedIn Profile"
            >
              {/* Comment: Change this LinkedIn link if needed */}
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>

          {/* CTA Action Buttons */}
          <div className="mt-4 flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-stretch sm:items-start justify-center sm:justify-start">
            <a
              href="#projects"
              className="rounded-xl bg-[#915EFF] px-6 py-3 text-center text-[16px] font-bold text-white shadow-lg shadow-[#915eff]/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#804dee] hover:shadow-[#915eff]/40 active:translate-y-0 w-full sm:w-auto"
            >
              View Projects
            </a>
            
            {/* Comment: Change resume file name/path here if needed */}
            <a
              href="/resume/vanji_resume.pdf"
              download
              className="rounded-xl border-2 border-[#915EFF] px-6 py-3 text-center text-[16px] font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#915EFF]/10 active:translate-y-0 w-full sm:w-auto"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="rounded-xl border border-secondary px-6 py-3 text-center text-[16px] font-bold text-secondary transition duration-300 hover:-translate-y-0.5 hover:border-white hover:text-white active:translate-y-0 w-full sm:w-auto"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>

      <ComputersCanvas />
    </section>
  );
};

export default Hero;
