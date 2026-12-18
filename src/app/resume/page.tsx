import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { ResumePages } from "@/components/ResumePages";
import { BackButton } from "@/components/Transition";
import { resume, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `The resume of ${site.firstName} ${site.lastName}.`,
};

const download = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M12 4v12M6 11l6 6 6-6M5 20h14" />
  </svg>
);

export default function ResumePage() {
  return (
    <main id="top" className="relative">
      <article className="wrap flex flex-col gap-7 pt-5 pb-[clamp(32px,6vw,64px)]">
        <BackButton />
        <div className="enter flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-3">
          <p className="label">
            <span className="text-acc">Resume</span> · Updated {resume.updated}
          </p>
          <h1 className="font-display text-[clamp(44px,7vw,96px)] leading-[0.95] font-bold tracking-[-0.04em]">
            My <span className="silver">resume</span>.
          </h1>
          </div>
          {resume.file && (
            <a href={resume.file} download className="btn bg-fg text-inv">
              Download resume
              {download}
            </a>
          )}
        </div>

        {resume.file ? (
          <div className="enter mx-auto w-full max-w-[860px]">
            <ResumePages file={resume.file} />
          </div>
        ) : (
          <div className="enter mx-auto flex aspect-[1/1.414] w-full max-w-[760px] items-center justify-center rounded-md border border-line bg-bg2 text-sm text-mut">
            Your resume PDF shows here
          </div>
        )}
      </article>
      <Contact />
    </main>
  );
}
