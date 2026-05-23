type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "VANJINATHAN U | Junior AI Engineer",
    fullName: "VANJINATHAN U",
    email: "vanjinathan1101@gmail.com",
  },
  hero: {
    name: "VANJINATHAN U",
    p: ["Building real-world AI solutions with", "Artificial Intelligence, Data Science, and Cybersecurity."],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `I am an aspiring B.Tech Artificial Intelligence and Data Science undergraduate with a strong interest in Generative AI, intelligent systems, Machine Learning, Deep Learning, Cybersecurity, and real-world AI solutions. I have hands-on experience with Python, Git, VS Code, Google Colab, and AI-based project development. I enjoy solving practical problems using technology and continuously improving my skills in AI, data science, cybersecurity, and software development.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Internships & Experience.",
    },
    feedbacks: {
      p: "What others say",
      h2: "Testimonials.",
    },
    works: {
      p: "My projects",
      h2: "Projects.",
      content: `Following projects showcase my skills and experience through real-world examples of my work. Each project is briefly described with links to code repositories and live demos in it. It reflects my ability to solve complex problems, work with different technologies, and manage projects effectively.`,
    },
  },
};

