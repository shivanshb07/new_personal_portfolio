/**
 * Ask SB: the chat button at the bottom right of every page.
 *
 * Visitors pick a question and get the answer written here. Nothing is typed
 * and no AI is involved, so the bot only ever says what this file says.
 *
 * To change it:
 * - Edit `text` for the words of an answer.
 * - Edit `groups` for the chips under an answer. Each chip is a plain label, or
 *   { label, href } to make it a link.
 * - Add, remove or reorder questions in `questions`. They show in this order.
 *
 * Some chip lists are read from site.ts (skills, experience, projects,
 * interests, socials), so they update when that file does.
 */
import { experience, interests, projects, site, skills, socials } from "./site";

export type AskChip = string | { label: string; href: string };
export type AskGroup = { title: string; items: AskChip[] };
export type AskAnswer = { question: string; text: string; groups?: AskGroup[] };

export const askSB = {
  /** The small bubble beside the button, on wider screens. */
  tip: "Ask me about Shivansh",
  /** Under the name in the chat header. */
  subtitle: "Quick answers about Shivansh",
  /** The first message when the chat opens. */
  greeting: "Hi! I'm Ask SB. Pick a question below and I'll tell you about Shivansh.",
  /** Above the questions, before and after the first one is asked. */
  firstLabel: "Pick a question",
  nextLabel: "Ask something else",
  /** Shown in the side panel once every question has been asked. */
  allAsked: "That's everything for now. For anything else, reach out through the Contact section.",
  /** The line at the bottom of the chat. */
  footer: "Tap a question to see the answer.",

  questions: [
    {
      question: "What is Shivansh Bahl's skillset?",
      text: "Here's Shivansh's toolkit, grouped by area:",
      groups: skills.map((group) => ({ title: group.title, items: group.items })),
    },
    {
      question: "What does Shivansh do?",
      text: "Shivansh is a backend engineer with 2+ years of experience building scalable systems in Java, Spring Boot, Kafka and microservices. Most recently, Shivansh was a Technical Project Manager at Radiansys, leading the backend of their VFX AI project. The About section has the full story.",
    },
    {
      question: "What are Shivansh's best projects?",
      text: "Three good places to start. Each one has a full case study under Selected work.",
      groups: [
        {
          title: "Featured projects",
          items: projects.slice(0, 3).map((p) => ({ label: p.name, href: `/work/${p.slug}` })),
        },
      ],
    },
    {
      question: "Where has Shivansh worked?",
      text: "Shivansh's experience so far:",
      groups: [{ title: "Experience", items: experience.map((e) => `${e.role} · ${e.company}`) }],
    },
    {
      question: "What is Shivansh interested in?",
      text: "Outside work, Shivansh is into:",
      groups: [{ title: "Interests", items: interests.map((i) => i.name) }],
    },
    {
      question: "How can I contact Shivansh?",
      text: `The quickest way is email at ${site.email}. You can also reach out here:`,
      groups: [
        {
          title: "Socials",
          items: [
            { label: "LinkedIn", href: socials.linkedin.url },
            { label: "Instagram", href: socials.instagram.url },
            { label: "GitHub", href: socials.github.url },
            { label: "Resume", href: "/resume" },
          ],
        },
      ],
    },
  ] satisfies AskAnswer[],
};
