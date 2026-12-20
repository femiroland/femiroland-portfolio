// Skill order = keyboard layout, 6 per row

export enum SkillNames {
  JS = "js",
  TS = "ts",
  REACT = "react",
  TAILWIND = "tailwind",
  GIT = "git",
  NODEJS = "nodejs",
  EXPRESS = "express",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  DOCKER = "docker",
  NGINX = "nginx",
  CLAUDE = "claude",
  CLOUDFLARE = "cloudflare",
  AWS = "aws",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  keyboardIcon?: string;
  keyboardColor?: string;
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    id: 1,
    name: "js",
    label: "JavaScript",
    shortDescription: "Building interactive and dynamic web experiences.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription: "Adding type safety and structure to JavaScript applications.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/ts.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.REACT]: {
    id: 3,
    name: "react",
    label: "React",
    shortDescription: "Building reusable components and interactive user interfaces.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.TAILWIND]: {
    id: 4,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Creating responsive interfaces with utility-first CSS.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    keyboardIcon: "/assets/keyboard/logos/tailwind.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.GIT]: {
    id: 5,
    name: "git",
    label: "Git",
    shortDescription: "Managing code, version history and development workflows.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.NODEJS]: {
    id: 6,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "Working with JavaScript beyond the browser.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.EXPRESS]: {
    id: 7,
    name: "express",
    label: "Express",
    shortDescription: "Building server-side applications and REST APIs.",
    color: "#b0b0b0",
    icon: "https://cdn.simpleicons.org/express/9CA3AF",
    keyboardIcon: "/assets/keyboard/logos/express.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.POSTGRES]: {
    id: 8,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "Working with relational databases and structured data.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    keyboardIcon: "/assets/keyboard/logos/postgres.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.MONGODB]: {
    id: 9,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "Working with document-based database systems.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    keyboardIcon: "/assets/keyboard/logos/mongodb.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.DOCKER]: {
    id: 10,
    name: "docker",
    label: "Docker",
    shortDescription: "Packaging applications and managing development environments.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    keyboardIcon: "/assets/keyboard/logos/docker.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.NGINX]: {
    id: 11,
    name: "nginx",
    label: "Nginx",
    shortDescription: "Web server configuration and reverse proxy fundamentals.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nginx.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.CLAUDE]: {
    id: 12,
    name: "claude",
    label: "Claude",
    shortDescription: "AI-assisted development, problem solving and prototyping.",
    color: "#b0b0b0",
    icon: "https://cdn.simpleicons.org/claude/9CA3AF",
    keyboardIcon: "/assets/keyboard/logos/claude.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.CLOUDFLARE]: {
    id: 13,
    name: "cloudflare",
    label: "Cloudflare",
    shortDescription: "Web infrastructure, DNS and application delivery.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg",
    keyboardIcon: "/assets/keyboard/logos/cloudflare.svg",
    keyboardColor: "#222222",
  },

  [SkillNames.AWS]: {
    id: 14,
    name: "aws",
    label: "AWS",
    shortDescription: "Cloud infrastructure and application deployment fundamentals.",
    color: "#b0b0b0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    keyboardIcon: "/assets/keyboard/logos/aws.svg",
    keyboardColor: "#222222",
  },
};

export type Experience = {
  id: number;
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [];

export const themeDisclaimers = {
  light: [
    "A brighter perspective.",
    "Light mode activated.",
    "A different way to see things.",
  ],
  dark: [
    "Back to the dark side.",
    "Dark mode activated.",
    "Designed for focus.",
  ],
};
