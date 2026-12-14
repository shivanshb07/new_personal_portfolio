import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { BackButton } from "@/components/Transition";
import { resume, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `The resume of ${site.firstName} ${site.lastName}.`,
};

export default function ResumePage() {
  const fileName = resume.file.split("/").pop() || "Your resume PDF";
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
          {resume.file ? (
            <a href={resume.file} download className="btn bg-fg text-inv">
              Download PDF
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M12 4v12M6 11l6 6 6-6M5 20h14" />
              </svg>
            </a>
          ) : (
            <span className="btn pointer-events-none border border-line text-mut">Download PDF</span>
          )}
        </div>

        <div className="enter overflow-hidden rounded-[20px] border border-line bg-bg2">
          <div className="label flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
            <span className="break-all normal-case">{fileName}</span>
            {resume.file && (
              <a href={resume.file} target="_blank" rel="noopener noreferrer" className="hover:text-fg">Open full screen ↗</a>
            )}
          </div>
          {resume.file ? (
            <>
              <iframe src={resume.file} title="Resume PDF" className="hidden h-[85vh] w-full sm:block" />
              {/* Most phone browsers cannot show a PDF inside a page. */}
              <p className="px-5 py-16 text-center text-mut sm:hidden">
                <a href={resume.file} target="_blank" rel="noopener noreferrer" className="btn border border-line text-fg">Open the PDF</a>
              </p>
            </>
          ) : (
            <div className="flex justify-center bg-bg p-[clamp(16px,4vw,48px)]">
              <div className="flex aspect-[1/1.414] w-full max-w-[760px] items-center justify-center rounded-md border border-line bg-bg2 text-sm text-mut">
                Your resume PDF shows here
              </div>
            </div>
          )}
        </div>
      </article>
      <Contact />
    </main>
  );
}
