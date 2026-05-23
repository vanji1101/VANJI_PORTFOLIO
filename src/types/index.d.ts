export type TCommonProps = {
  title?: string;
  name?: string;
  icon?: string;
};

export type TExperience = {
  companyName: string;
  iconBg: string;
  date: string;
  points: string[];
} & Required<Omit<TCommonProps, "name">>;

export type TTestimonial = {
  testimonial: string;
  designation: string;
  company: string;
  image: string;
} & Required<Pick<TCommonProps, "name">>;

export type TProject = {
  description: string;
  features: string[];
  tags: {
    name: string;
    color: string;
  }[];
  image: string;
  sourceCodeLink: string;
  demoLink: string;
} & Required<Pick<TCommonProps, "name">>;

export type TTechnology = Required<Omit<TCommonProps, "title">>;

export type TNavLink = {
  id: string;
} & Required<Pick<TCommonProps, "title">>;

export type TService = Required<Omit<TCommonProps, "name">>;

export type TMotion = {
  direction: "up" | "down" | "left" | "right" | "";
  type: "tween" | "spring" | "just" | "";
  delay: number;
  duration: number;
};

export type TEducation = {
  degree: string;
  institution: string;
  details: string;
  year: string;
  iconBg: string;
  icon?: string;
};

export type TCertification = {
  title: string;
  issuer: string;
  date?: string;
  credentialUrl: string;
};

export type TAchievement = {
  title: string;
  description: string;
};

export type TSkillData = {
  name: string;
  percentage: number;
};

