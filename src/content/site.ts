/**
 * All the text on the site lives here. Edit this file to update the portfolio.
 *
 * - Anything in [square brackets] is a placeholder waiting for your real content.
 * - Pictures: put the file in public/images, then write its path, e.g. "/images/me.jpg".
 * - Leave a picture, link or file as "" and the site shows a placeholder instead.
 * - To add or remove an item in a list, copy or delete one whole { ... } block.
 */

export const site = {
  firstName: "Shivansh",
  lastName: "Bahl",
  title: "Shivansh Bahl | Portfolio",
  description: "The personal portfolio of Shivansh Bahl.",
  status: "[Open to opportunities]",
  intro: "[Your one-line intro: what you do and what you care about building.]",
  email: "shivbahl2003@gmail.com",
  year: 2026,
  photo: "/images/shivansh.jpg",
};

/**
 * Page sections, in order. `silver` is the part of the heading that shines, and
 * `highlight` is a part that gets an underline when you hover over it.
 */
type SectionHeading = {
  id: string;
  nav: string;
  before: string;
  highlight?: string;
  middle?: string;
  silver: string;
  after: string;
};

export const sections: SectionHeading[] = [
  { id: "about", nav: "About", before: "[A headline that ", highlight: "sums you up", middle: " in a ", silver: "sentence", after: ".]" },
  { id: "skills", nav: "Skills", before: "My ", silver: "toolkit", after: "." },
  { id: "experience", nav: "Experience", before: "Where I've ", silver: "worked", after: "." },
  { id: "work", nav: "Work", before: "Things I've ", silver: "built", after: "." },
  { id: "interests", nav: "Interests", before: "Beyond ", silver: "work", after: "." },
  { id: "highlights", nav: "Highlights", before: "Moments that ", silver: "shaped me", after: "." },
  { id: "posts", nav: "Writing", before: "From ", silver: "LinkedIn", after: "." },
  { id: "contact", nav: "Contact", before: "Let's build ", silver: "something", after: "." },
];

export const about = {
  paragraphs: [
    "[Who you are, and what you study or work on.]",
    "[What drives you, and the kind of problems you like solving.]",
    "[What you are looking for next. As visitors scroll, each word lights up, and it glows when they hover over it.]",
  ],
  facts: [
    { label: "Based in", value: "[City]" },
    { label: "Focus", value: "[Your focus area]" },
  ],
};

/** These also fill the scrolling strip under the first screen. */
export const skills = [
  { title: "Languages", items: ["Java", "Python", "SQL"] },
  { title: "Backend", items: ["Spring Boot", "Microservices", "Kafka", "REST APIs"] },
  { title: "AI & LLMs", items: ["AI/ML", "LLMs", "RAG", "LangChain", "LangGraph"] },
];

/** Newest first. */
export const experience = [
  {
    dates: "[Start] — [End]",
    role: "[Role]",
    company: "[Company]",
    location: "[Location]",
    summary: "[One or two lines on what you did and the impact.]",
  },
  {
    dates: "[Start] — [End]",
    role: "[Role]",
    company: "[Company]",
    location: "[Location]",
    summary: "[One or two lines on what you did and the impact.]",
  },
  {
    dates: "[Start] — [End]",
    role: "[Role or education]",
    company: "[Organisation]",
    location: "[Location]",
    summary: "[One or two lines on what you did and the impact.]",
  },
];

/** The big scrolling words above the Work section. */
export const band = ["Design", "Build", "Learn", "Ship"];

/** `slug` is the page address: "my-app" becomes /work/my-app. Each must be different. */
export const projects = [
  {
    slug: "project-1",
    name: "[Project 1]",
    summary: "[What it does and the result, in one line.]",
    image: "",
    year: "[Year]",
    role: "[Your role]",
    problem: "[What needed solving and for whom.]",
    approach: "[Your approach, decisions and stack.]",
    outcome: "[The result, with real numbers if you have them.]",
  },
  {
    slug: "project-2",
    name: "[Project 2]",
    summary: "[What it does and the result, in one line.]",
    image: "",
    year: "[Year]",
    role: "[Your role]",
    problem: "[What needed solving and for whom.]",
    approach: "[Your approach, decisions and stack.]",
    outcome: "[The result, with real numbers if you have them.]",
  },
  {
    slug: "project-3",
    name: "[Project 3]",
    summary: "[What it does and the result, in one line.]",
    image: "",
    year: "[Year]",
    role: "[Your role]",
    problem: "[What needed solving and for whom.]",
    approach: "[Your approach, decisions and stack.]",
    outcome: "[The result, with real numbers if you have them.]",
  },
  {
    slug: "project-4",
    name: "[Project 4]",
    summary: "[What it does and the result, in one line.]",
    image: "",
    year: "[Year]",
    role: "[Your role]",
    problem: "[What needed solving and for whom.]",
    approach: "[Your approach, decisions and stack.]",
    outcome: "[The result, with real numbers if you have them.]",
  },
];

export const interests = [
  { name: "[Interest 1]", image: "" },
  { name: "[Interest 2]", image: "" },
  { name: "[Interest 3]", image: "" },
];

export const highlights = [
  {
    date: "[Month Year]",
    title: "[Highlight 1]",
    text: "[A short description of this moment and why it mattered to you.]",
    image: "",
  },
  {
    date: "[Month Year]",
    title: "[Highlight 2]",
    text: "[A short description of this moment and why it mattered to you.]",
    image: "",
  },
  {
    date: "[Month Year]",
    title: "[Highlight 3]",
    text: "[A short description of this moment and why it mattered to you.]",
    image: "",
  },
];

/** `url` is the full link to the post, starting with https:// */
/** `image` is the post's photo in public/images/posts, shown as the card's background. */
export const posts = [
  {
    date: "Sep 2025",
    title: "The end of one chapter is just the start of another",
    excerpt: "Four years at Chitkara University (2021–2025): I completed my B.E. in Computer Science and Engineering.",
    url: "https://www.linkedin.com/posts/shivansh-bahl_convocation-engineering-engineeringdegree-ugcPost-7368184285511520258-oZ9a/",
    image: "/images/posts/graduation.jpg",
  },
  {
    date: "Dec 2025",
    title: "Rising Star in Project Management",
    excerpt: "Receiving this award at Radiansys, where I grew into a project management role, has been a meaningful milestone.",
    url: "https://www.linkedin.com/posts/shivansh-bahl_awardwinning-annualday-radiansys-ugcPost-7411684746050777088-D1G7/",
    image: "/images/posts/rising-star.jpg",
  },
  {
    date: "Jul 2024",
    title: "Grind it, until you achieve it",
    excerpt: "I was selected as a Software Test Engineer Trainee at SalesCode.ai, through campus placement at Chitkara University.",
    url: "https://www.linkedin.com/posts/shivansh-bahl_salescodeai-salescode-newjob-ugcPost-7214506920437534720-yR6h/",
    image: "/images/posts/salescode.jpg",
  },
];

/** `url` is the full link to your profile, starting with https:// */
export const socials = {
  linkedin: { name: "Shivansh Bahl", note: "[Headline or follower count]", url: "https://www.linkedin.com/in/shivansh-bahl/" },
  instagram: { name: "@_shivanshb_", note: "[What you post about]", url: "https://www.instagram.com/_shivanshb_/" },
  github: { name: "@shivanshb07", note: "[Repos or what you build]", url: "https://github.com/shivanshb07" },
};

/** Put the PDF in the public folder, then set file to "/Shivansh_Bahl_Resume.pdf". */
export const resume = {
  file: "",
  updated: "[Month Year]",
};
