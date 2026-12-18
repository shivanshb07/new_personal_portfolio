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
  description: "Shivansh Bahl is a backend engineer building scalable systems with Java, Spring Boot, Kafka and microservices.",
  status: "[Open to opportunities]",
  intro: "Backend engineer with 2+ years of building scalable systems in Java, Spring Boot, Kafka and microservices.",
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
  { id: "about", nav: "About", before: "I build ", highlight: "backend systems", middle: " that hold up at ", silver: "scale", after: "." },
  { id: "skills", nav: "Skills", before: "My ", silver: "toolkit", after: "." },
  { id: "experience", nav: "Experience", before: "Where I've ", silver: "worked", after: "." },
  { id: "work", nav: "Work", before: "Things I've ", silver: "built", after: "." },
  { id: "interests", nav: "Interests", before: "Beyond ", silver: "work", after: "." },
  { id: "highlights", nav: "Highlights", before: "Moments that ", silver: "shaped me", after: "." },
  { id: "linkedin", nav: "Writing", before: "From ", silver: "LinkedIn", after: "." },
  { id: "contact", nav: "Contact", before: "Let's build ", silver: "something", after: "." },
];

export const about = {
  paragraphs: [
    "I'm a backend engineer with 2+ years of experience building scalable systems with Core Java, Spring Boot, MySQL, REST and SOAP APIs, and microservices.",
    "I have a strong foundation in OOP, data structures and algorithms, system design and SQL optimisation, and hands-on experience with Kafka, CI/CD, performance tuning and fixing production issues.",
    "I like building reliable backend solutions, connecting business systems, and working with cross-functional teams to ship high-quality software.",
  ],
  facts: [
    { label: "Focus", value: "Backend engineering" },
    { label: "Experience", value: "2+ years" },
    { label: "Education", value: "B.E. CSE, Chitkara University" },
    { label: "CGPA", value: "9.06" },
  ],
};

/** These also fill the scrolling strip under the first screen. */
export const skills = [
  { title: "Languages", items: ["Java", "Python", "JavaScript", "SQL"] },
  { title: "Backend", items: ["Spring Boot", "Microservices", "REST APIs", "SOAP APIs", "Kafka", "Kafka Streams", "MySQL", "DuckDB"] },
  { title: "Cloud & DevOps", items: ["AWS CloudWatch", "AWS S3", "Jenkins", "CI/CD", "GitHub", "Postman"] },
  { title: "Full stack", items: ["React", "Node.js", "Express", "MongoDB"] },
  { title: "AI & LLMs", items: ["AI/ML", "LLMs", "RAG", "LangChain", "LangGraph", "OpenAI APIs"] },
  { title: "Concepts & teamwork", items: ["Data structures & algorithms", "OOP", "System design", "Team management", "Jira", "Confluence"] },
];

/** Newest first. Leave `location` or `stack` as "" to hide it. */
export const experience = [
  {
    dates: "Apr 2025 — Aug 2026",
    role: "Technical Project Manager (Backend Developer)",
    company: "Radiansys",
    location: "",
    stack: "Java · Spring Boot · Kafka · AWS",
    summary:
      "Built and managed Radiansys's VFX AI project: 15+ RESTful APIs and microservices in Java and Spring Boot, coordinating a cross-functional team of 10+ through Jira and Confluence. Designed the backend for high-volume video processing, improving efficiency by 30–40%, and added Kafka event streaming that cut response latency by 35% across 10K+ daily events.",
  },
  {
    dates: "Jan 2025 — Mar 2025",
    role: "Technical Project Associate (Backend Developer)",
    company: "SalesCode.ai",
    location: "",
    stack: "Java · Spring Boot · Kafka Streams · DuckDB",
    summary:
      "Supported Coca-Cola India's SLMG backend for 160k+ retailers and 1.4k distributors, optimising SQL to make report generation 30% faster. Used DuckDB on BBPL to speed up data processing by 20–30%, built Java microservices and Kafka Streams workflows for scheme processing, and kept systems reliable with AWS CloudWatch and Jenkins CI/CD.",
  },
  {
    dates: "Jul 2024 — Dec 2024",
    role: "Technical Project Trainee (Backend Trainee)",
    company: "SalesCode.ai",
    location: "",
    stack: "Java · Spring Boot · MySQL · Kafka",
    summary:
      "Maintained backend services and fixed issues across retailer and distributor modules of Coca-Cola India's SLMG system. Worked on pricing and scheme logic, cut query times for pricing data by 20–25% in MySQL, and helped build Kafka Streams pipelines that reduced manual work by 20–30%.",
  },
];

/** The big scrolling words above the Work section. */
export const band = ["Design", "Build", "Learn", "Ship"];

/** `slug` is the page address: "my-app" becomes /work/my-app. Each must be different. */
export const projects = [
  {
    slug: "vfx-ai-platform",
    name: "VFX AI platform",
    summary: "Backend for Radiansys's VFX AI project: 15+ APIs and microservices handling high-volume video processing.",
    image: "",
    year: "2025–2026",
    role: "Technical Project Manager and backend developer",
    problem: "Radiansys's VFX AI product needed a backend that could process high volumes of video reliably, with real-time notifications across many services.",
    approach: "Built 15+ RESTful APIs and microservices in Java and Spring Boot, designed the architecture for the video processing workflows, and used Kafka event streaming for asynchronous work and communication between services. Led a cross-functional team of 10+ through Jira and Confluence.",
    outcome: "Operational efficiency improved by 30–40% across the distributed services, and response latency dropped by 35% while handling 10K+ events a day.",
  },
  {
    slug: "coca-cola-retail-backend",
    name: "Coca-Cola India retail backend",
    summary: "Backend systems for SLMG and BBPL, serving 160k+ retailers and 1.4k distributors.",
    image: "",
    year: "2024–2025",
    role: "Backend developer at SalesCode.ai",
    problem: "Coca-Cola India's bottlers needed fast, accurate reports and pricing for 160k+ retailers and 1.4k distributors, without recurring production issues.",
    approach: "Optimised SQL and MySQL queries, used DuckDB for faster data processing, and built Java microservices and Kafka Streams workflows for real-time scheme processing. Worked through complex pricing and scheme rules, and monitored with AWS CloudWatch and Jenkins CI/CD.",
    outcome: "Report generation became 30% faster, data processing 20–30% faster, pricing queries 20–25% faster, and manual intervention dropped by 20–30%.",
  },
  {
    slug: "market-mate",
    name: "Market Mate",
    summary: "An e-commerce website built on the MERN stack, with separate views for admins and shoppers.",
    image: "",
    year: "[Year]",
    role: "Full stack developer",
    problem: "An online shop needs one platform where shoppers can browse a large range of products and admins can manage them.",
    approach: "Built with the MERN stack: React, Node.js, Express and MongoDB, with HTML and CSS, focusing on a user-friendly design.",
    outcome: "A working store where both admins and users can explore and manage a wide range of products.",
  },
  {
    slug: "budget-buddy",
    name: "Budget Buddy",
    summary: "A financial management portal for tracking income and expenses, with real-time balance analytics.",
    image: "",
    year: "[Year]",
    role: "Full stack developer",
    problem: "People need a simple way to track what comes in and what goes out, and see their balance at a glance.",
    approach: "Built with the MERN stack: React, Node.js, Express and MongoDB, storing each transaction's history in MongoDB.",
    outcome: "A portal that tracks income and expenses and shows balance analytics in real time.",
  },
];

export const interests = [
  { name: "[Interest 1]", image: "" },
  { name: "[Interest 2]", image: "" },
  { name: "[Interest 3]", image: "" },
];

export const highlights = [
  {
    date: "Dec 2025",
    title: "Rising Star in Project Management",
    text: "Won the award at Radiansys's annual day, for growing into a project management role.",
    image: "/images/posts/rising-star.jpg",
  },
  {
    date: "Sep 2025",
    title: "Graduated from Chitkara University",
    text: "Completed my B.E. in Computer Science and Engineering with a CGPA of 9.06.",
    image: "/images/posts/graduation.jpg",
  },
  {
    date: "Jul 2024",
    title: "First role at SalesCode.ai",
    text: "Joined as a backend trainee through campus placement, working on Coca-Cola India's systems.",
    image: "/images/posts/salescode.jpg",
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
  file: "/Shivansh_Bahl_Resume.pdf",
  updated: "Dec 2026",
};
