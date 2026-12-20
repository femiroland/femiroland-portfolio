const config = {
  title: "Femi Roland | Software Developer",

  description: {
    long: "Femi Roland is a software developer building interactive web experiences and digital products. Explore Wally, Waya and Stash.",
    short: "Software developer building interactive web experiences and digital products.",
  },

  keywords: [
    "Femi Roland",
    "software developer",
    "frontend developer",
    "web development",
    "JavaScript",
    "TypeScript",
    "React",
    "Tailwind CSS",
  ],

  author: "Femi Roland",
  email: "mailto:thefemiroland@gmail.com",
  site: "https://femiroland.online",

  githubUsername: "femiroland",
  githubRepo: "3d-portfolio",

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
