export enum SkillNames {
  HTML = "html",
  CSS = "css",
  JS = "js",
  TS = "ts",
  REACT = "react",
  TAILWIND = "tailwind",
  REST = "rest",
  GIT = "git",
  GITHUB = "github",
  VERCEL = "vercel",
  NODEJS = "nodejs",
  POSTGRES = "postgres",
  CLAUDE = "claude",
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

const neutral = "#D4D4D8";
const keycap = "#292929";

export const SKILLS: Record<string, Skill> = {
  [SkillNames.HTML]: {
    id: 1,
    name: "html",
    label: "HTML5",
    shortDescription: "Structuring accessible, semantic web experiences.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    keyboardColor: keycap,
  },

  [SkillNames.CSS]: {
    id: 2,
    name: "css",
    label: "CSS3",
    shortDescription: "Building responsive layouts and polished interfaces.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    keyboardColor: keycap,
  },

  [SkillNames.JS]: {
    id: 3,
    name: "js",
    label: "JavaScript",
    shortDescription: "Building interactive experiences and application logic.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: keycap,
  },

  [SkillNames.TS]: {
    id: 4,
    name: "ts",
    label: "TypeScript",
    shortDescription: "Writing structured and maintainable JavaScript applications.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/ts.svg",
    keyboardColor: keycap,
  },

  [SkillNames.REACT]: {
    id: 5,
    name: "react",
    label: "React",
    shortDescription: "Developing reusable components and modern user interfaces.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: keycap,
  },

  [SkillNames.TAILWIND]: {
    id: 6,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Creating responsive interfaces with utility-first styling.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    keyboardIcon: "/assets/keyboard/logos/tailwind.svg",
    keyboardColor: keycap,
  },

  [SkillNames.REST]: {
    id: 7,
    name: "rest",
    label: "REST APIs",
    shortDescription: "Connecting applications to external services and data.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    keyboardColor: keycap,
  },

  [SkillNames.GIT]: {
    id: 8,
    name: "git",
    label: "Git",
    shortDescription: "Managing source code and tracking development changes.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: keycap,
  },

  [SkillNames.GITHUB]: {
    id: 9,
    name: "github",
    label: "GitHub",
    shortDescription: "Code collaboration, repository management and version control.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    keyboardColor: keycap,
  },

  [SkillNames.VERCEL]: {
    id: 10,
    name: "vercel",
    label: "Vercel",
    shortDescription: "Deploying and hosting modern web applications.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
    keyboardColor: keycap,
  },

  [SkillNames.NODEJS]: {
    id: 11,
    name: "nodejs",
    label: "Node.js",
    shortDescription: "JavaScript runtime for server-side development.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg",
    keyboardColor: keycap,
  },

  [SkillNames.POSTGRES]: {
    id: 12,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "Relational database technology and SQL.",
    color: neutral,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    keyboardIcon: "/assets/keyboard/logos/postgres.svg",
    keyboardColor: keycap,
  },

  [SkillNames.CLAUDE]: {
    id: 13,
    name: "claude",
    label: "Claude",
    shortDescription: "AI-assisted development, exploration and problem solving.",
    color: neutral,
    icon: "https://cdn.simpleicons.org/claude/D97757",
    keyboardIcon: "/assets/keyboard/logos/claude.svg",
    keyboardColor: keycap,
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
    "A change of perspective.",
    "Switching to light mode.",
    "A little more light.",
    "Light mode activated.",
    "Welcome to the brighter side.",
  ],

  dark: [
    "Back to the essentials.",
    "Dark mode activated.",
    "Back to the dark side.",
    "A little less light.",
    "Welcome back.",
  ],
};
