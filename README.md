# Shivansh Bahl | Portfolio

My personal portfolio: who I am, what I've built, where I've worked and how to reach me. It is a single scrolling page in black, grey and silver, with a page for each project and one for my resume.

## Features

- **Silver theme** with dark and light modes. The choice is remembered on the next visit.
- **Opening animation** where the SB logo draws itself.
- **Curtain transitions** between pages, and a Back button on the resume page that returns to the same spot.
- **Motion throughout**: a photo that leans toward the mouse, letters and words that react on hover, sections that rise into view, and a background light that follows the cursor.
- **Sections** for About, Skills, Experience, Work, Interests, Highlights, Writing and Contact.
- **Project pages** created automatically from the content file.
- **Resume page** with a PDF viewer and download button.
- **Works on phones**, and turns animation off for visitors whose device asks for reduced motion.

## Built with

- [Next.js](https://nextjs.org) 16 and React 19
- TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4
- [Framer Motion](https://motion.dev)

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/shivanshb07/new_personal_portfolio.git
cd new_personal_portfolio
npm install
npm run dev
```

Then open http://localhost:3000. Saved changes appear straight away.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site locally |
| `npm run dev:fresh` | Clears the temporary `.next` folder, then runs the site. Use it if you see "An unexpected Turbopack error occurred" |
| `npm run build` | Makes the production version |
| `npm start` | Runs the production version after a build |
| `npm run lint` | Checks the code for problems |

## Updating the content

All the text lives in [`src/content/site.ts`](src/content/site.ts). Anything in `[square brackets]` is a placeholder still to be filled in.

| To change | Do this |
| --- | --- |
| Text, skills, experience, links | Edit the matching block in `site.ts` |
| A photo or screenshot | Put the file in `public/images`, then set its path, such as `"/images/my-app.jpg"` |
| The resume | Put the PDF in `public`, then set `resume.file`, such as `"/Shivansh_Bahl_Resume.pdf"` |
| Add a project | Copy a block in `projects` and give it a new `slug`. `slug: "my-app"` creates the page `/work/my-app` |

A picture, link or file left as `""` shows a placeholder or is simply not clickable.

Colours and animations are in [`src/app/globals.css`](src/app/globals.css).

## Project structure

```
public/                  Photos, screenshots and the resume PDF
src/
  app/
    page.tsx             Home page
    resume/              Resume page
    work/[slug]/         Project pages
    layout.tsx           Header, footer, loader and fonts
    globals.css          Theme and animations
  components/            Logo, header, hero, transitions and shared pieces
    sections/            One file for each section of the home page
  content/
    site.ts              All the text and links
```

## Deploying

The site is ready for [Vercel](https://vercel.com):

1. Sign in to Vercel with GitHub and choose **Add New > Project**.
2. Import this repository. Vercel detects Next.js, so the default settings work.
3. Select **Deploy**.

After that, every push to `main` updates the live site.

## Contact

[LinkedIn](https://www.linkedin.com/in/shivansh-bahl/) · [Instagram](https://www.instagram.com/_shivanshb_/) · [GitHub](https://github.com/shivanshb07)
