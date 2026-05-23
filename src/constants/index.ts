import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
  TEducation,
  TCertification,
  TAchievement,
  TSkillData,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  mongodb,
  git,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "certifications",
    title: "Certifications",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Generative AI",
    icon: web,
  },
  {
    title: "Machine Learning",
    icon: mobile,
  },
  {
    title: "Deep Learning",
    icon: backend,
  },
  {
    title: "Cybersecurity",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "Python",
    icon: javascript, // Placeholder or we can render text/custom icon in Tech.tsx
  },
  {
    name: "Git & GitHub",
    icon: git,
  },
  {
    name: "SQL",
    icon: mongodb,
  },
  {
    name: "Flutter",
    icon: reactjs,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
];

const experiences: TExperience[] = [
  {
    title: "Ethical Hacking Virtual Internship",
    companyName: "AICTE – EduSkills (Remote)",
    icon: tesla,
    iconBg: "#1d1836",
    date: "Oct 2024 – Dec 2024",
    points: [
      "Learned core concepts of ethical hacking, network security, and vulnerability assessment.",
      "Performed basic security testing and vulnerability assessment of web applications.",
      "Gained hands-on experience with industry standard cybersecurity and penetration testing tools.",
    ],
  },
  {
    title: "AI Intern",
    companyName: "Novitech (On-site)",
    icon: starbucks,
    iconBg: "#383E56",
    date: "Aug 2024 – Sep 2024",
    points: [
      "Assisted in building AI-based desktop/web applications using Python.",
      "Worked on data preprocessing, feature engineering, and basic machine learning modeling tasks.",
      "Gained hands-on experience with modern AI workflows, model deployment, and version control.",
    ],
  },
  {
    title: "Advanced Diploma in Python Programming",
    companyName: "CSC Offline Training Program",
    icon: shopify,
    iconBg: "#1d1836",
    date: "Jun 2023 – Aug 2023",
    points: [
      "Built a strong foundation in Python programming, fundamental data structures, and algorithmic problem-solving.",
      "Developed basic applications and automation scripts to improve productivity.",
      "Practiced writing clean, efficient, and well-documented code according to PEP 8 standards.",
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "I worked with Vanjinathan on Genesis Hackathon projects, and his dedication to resolving FastAPI backend issues was outstanding.",
    name: "Team Member",
    designation: "Developer",
    company: "Hackathon Team",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
];

const projects: TProject[] = [
  {
    name: "AgroVision – AI-Powered Smart Agriculture System",
    description:
      "AgroVision is an AI-powered smart agriculture platform designed to help farmers make better farming decisions using artificial intelligence and data-driven recommendations.",
    features: [
      "AI-based crop prediction and decision-making recommendations.",
      "Crop disease detection support through image classification.",
      "Agricultural data analysis and soil health analysis concepts.",
      "Tamil and English accessibility features for localization.",
    ],
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Python",
        color: "green-text-gradient",
      },
      {
        name: "FastAPI",
        color: "pink-text-gradient",
      },
      {
        name: "Machine Learning",
        color: "orange-text-gradient",
      },
      {
        name: "Firebase",
        color: "green-text-gradient",
      },
    ],
    image: carrent, // Placeholder screenshot, comment to replace later
    sourceCodeLink: "https://github.com/vanji1101/AgroVision", // GitHub link placeholder
    demoLink: "https://github.com/vanji1101/AgroVision", // Demo link placeholder
  },
  {
    name: "CyberGuard – Multilingual Cybersecurity Bot",
    description:
      "CyberGuard is a multilingual cybersecurity chatbot designed to help users understand cyber threats, safety practices, and preventive measures.",
    features: [
      "Cybersecurity awareness conversation interface.",
      "Multiple language support for reaching diverse groups of users.",
      "Guidance on cyber threats, safety practices, and preventive measure suggestions.",
    ],
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "AI Chatbot",
        color: "green-text-gradient",
      },
      {
        name: "NLP Basics",
        color: "pink-text-gradient",
      },
      {
        name: "Cybersecurity",
        color: "orange-text-gradient",
      },
    ],
    image: jobit, // Placeholder screenshot, comment to replace later
    sourceCodeLink: "https://github.com/vanji1101/CyberGuard", // GitHub link placeholder
    demoLink: "https://github.com/vanji1101/CyberGuard", // Demo link placeholder
  },
  {
    name: "Hospital Load Balancer System",
    description:
      "Hospital Load Balancer System is a healthcare-based project designed to manage hospital workload by distributing patients, resources, or service requests efficiently.",
    features: [
      "Hospital workload management and scheduling simulation.",
      "Patient/resource distribution concept to optimize throughput.",
      "Reduces waiting time and improves hospital service efficiency.",
      "Assists in emergency and resource allocation planning.",
    ],
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "Data Structures",
        color: "green-text-gradient",
      },
      {
        name: "Algorithm Design",
        color: "pink-text-gradient",
      },
      {
        name: "Database Basics",
        color: "orange-text-gradient",
      },
    ],
    image: tripguide, // Placeholder screenshot, comment to replace later
    sourceCodeLink: "https://github.com/vanji1101/Hospital-Load-Balancer", // GitHub link placeholder
    demoLink: "https://github.com/vanji1101/Hospital-Load-Balancer", // Demo link placeholder
  },
  {
    name: "CertiGuard – Fake Certificate Detection System",
    description:
      "CertiGuard is a fake certificate detection system that helps verify whether a certificate is real or fake using OCR and rule-based verification techniques.",
    features: [
      "Certificate image text extraction using OCR (Tesseract).",
      "Register number verification concept checking background databases.",
      "Date, signatures, and keyword pattern matching.",
      "Rule-based detection flow outputting confidence levels.",
    ],
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "OCR Tesseract",
        color: "green-text-gradient",
      },
      {
        name: "Image Processing",
        color: "pink-text-gradient",
      },
      {
        name: "Machine Learning",
        color: "orange-text-gradient",
      },
    ],
    image: carrent, // Placeholder screenshot, comment to replace later
    sourceCodeLink: "https://github.com/vanji1101/CertiGuard", // GitHub link placeholder
    demoLink: "https://github.com/vanji1101/CertiGuard", // Demo link placeholder
  },
];

const education: TEducation[] = [
  {
    degree: "B.Tech – Artificial Intelligence and Data Science",
    institution: "Dhanalakshmi Srinivasan Engineering College (Autonomous), Perambalur",
    details: "Focusing on Machine Learning, Deep Learning, Generative AI, and Data Analytics.",
    year: "2023 – 2027 (CGPA: 8.2)",
    iconBg: "#1d1836",
    icon: tesla,
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "St Joseph’s Higher Secondary School, Thirupapuliyur, Cuddalore",
    details: "Mathematics, Physics, Chemistry, and Computer Science stream.",
    year: "HSC – 71%",
    iconBg: "#383E56",
    icon: starbucks,
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "St Joseph’s Higher Secondary School, Thirupapuliyur, Cuddalore",
    details: "General secondary education curriculum.",
    year: "SSLC – 100% (All Pass)",
    iconBg: "#1d1836",
    icon: shopify,
  },
];

const certifications: TCertification[] = [
  {
    title: "Python for Data Science, AI & Development",
    issuer: "IBM Coursera",
    credentialUrl: "https://coursera.org",
  },
  {
    title: "Cyber Security / Ethical Hacking Virtual Internship",
    issuer: "AICTE EduSkills",
    credentialUrl: "https://eduskillsfoundation.org",
  },
  {
    title: "Learnathon 2025 Certificate",
    issuer: "ICT Academy / Learnathon",
    credentialUrl: "#",
  },
  {
    title: "AI Internship Certificate",
    issuer: "Novitech",
    credentialUrl: "#",
  },
  {
    title: "Advanced Diploma in Python Programming",
    issuer: "CSC Computer Education",
    credentialUrl: "#",
  },
];

const achievements: TAchievement[] = [
  {
    title: "Selected Participant – Niral Thiruvizha",
    description: "Shortlisted and participated in state-level hackathon/project exhibition events.",
  },
  {
    title: "Participated in Genesis Hackathon",
    description: "Collaborated in a team to build AI and data science solutions for real-world problems under tight timelines.",
  },
  {
    title: "Participated in Learnathon 2025",
    description: "Completed intensive self-paced technology and programming courses within a structured competition period.",
  },
];

const skills: TSkillData[] = [
  { name: "Python", percentage: 85 },
  { name: "Machine Learning", percentage: 75 },
  { name: "Cybersecurity", percentage: 70 },
  { name: "Git & GitHub", percentage: 80 },
  { name: "SQL", percentage: 70 },
  { name: "Flutter / App Development", percentage: 65 },
  { name: "Data Science", percentage: 75 },
  { name: "Problem Solving", percentage: 80 },
];

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  education,
  certifications,
  achievements,
  skills,
};

