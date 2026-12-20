const config = {
  title: "Femi Roland | Software Developer",

  description: {
    long: "Femi Roland is a software developer focused on building modern web experiences and digital products. Explore selected projects including Wally, Waya and Stash.",
    short: "Software developer building modern web experiences and digital products.",
  },

  keywords: [
    "Femi Roland",
    "software developer",
    "frontend developer",
    "web developer",
    "JavaScript",
    "TypeScript",
    "React",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Git",
    "GitHub",
    "Vercel",
    "fintech",
    "web applications",
  ],

  author: "Femi Roland",
  email: "mailto:thefemiroland@gmail.com",
  site: "https://femiroland.online",

  githubUsername: "femiroland",
  githubRepo: "femiroland-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },

  social: {
    twitter: "https://x.com/thefemiroland",
    linkedin: "https://www.linkedin.com/in/femiroland/",
    instagram: "",
    facebook: "",
    github: "https://github.com/femiroland",
  },
};

export { config };
