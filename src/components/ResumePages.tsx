"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFPageProxy } from "pdfjs-dist";

type Link = { url: string; left: number; top: number; width: number; height: number };
type Page = { ratio: number; links: Link[] };

/**
 * Draws each page of the resume PDF as a plain picture, with no viewer toolbar.
 * Links in the PDF (LinkedIn, GitHub and so on) stay clickable.
 */
export function ResumePages({ file }: { file: string }) {
  const [pages, setPages] = useState<Page[]>([]);
  const [failed, setFailed] = useState(false);
  const canvases = useRef<(HTMLCanvasElement | null)[]>([]);
  const docPages = useRef<PDFPageProxy[]>([]);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
        const task = pdfjs.getDocument({ url: file });
        cleanup = () => void task.destroy();
        const doc = await task.promise;
        const loaded = await Promise.all(
          Array.from({ length: doc.numPages }, (_, i) => doc.getPage(i + 1)),
        );
        if (cancelled) return;

        const info: Page[] = await Promise.all(
          loaded.map(async (page) => {
            const view = page.getViewport({ scale: 1 });
            const annotations = await page.getAnnotations();
            const links = annotations
              .filter((a) => a.subtype === "Link" && typeof a.url === "string")
              .map((a) => {
                const [x1, y1] = view.convertToViewportPoint(a.rect[0], a.rect[1]);
                const [x2, y2] = view.convertToViewportPoint(a.rect[2], a.rect[3]);
                return {
                  url: a.url as string,
                  left: (Math.min(x1, x2) / view.width) * 100,
                  top: (Math.min(y1, y2) / view.height) * 100,
                  width: (Math.abs(x2 - x1) / view.width) * 100,
                  height: (Math.abs(y2 - y1) / view.height) * 100,
                };
              });
            return { ratio: view.height / view.width, links };
          }),
        );
        docPages.current = loaded;
        setPages(info);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [file]);

  // Draw each page sharply at the width it shows at, and again when the window resizes.
  useEffect(() => {
    if (!pages.length) return;
    let tasks: { cancel: () => void }[] = [];
    const draw = () => {
      tasks.forEach((t) => t.cancel());
      tasks = [];
      docPages.current.forEach((page, i) => {
        const canvas = canvases.current[i];
        if (!canvas) return;
        const width = canvas.clientWidth * Math.min(devicePixelRatio || 1, 2.5);
        const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width });
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        const task = page.render({ canvas, viewport });
        task.promise.catch(() => {});
        tasks.push(task);
      });
    };
    draw();
    let timer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(draw, 200);
    };
    addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      removeEventListener("resize", onResize);
      tasks.forEach((t) => t.cancel());
    };
  }, [pages]);

  if (failed)
    return <p className="p-10 text-center text-mut">The resume could not be shown here. Use the download button instead.</p>;

  return (
    <div className="flex flex-col gap-4">
      {pages.length === 0 && <div className="aspect-[1/1.414] w-full animate-pulse rounded-md bg-white/80" aria-hidden />}
      {pages.map((page, i) => (
        <div key={i} className="relative w-full overflow-hidden rounded-md bg-white shadow-[0_20px_60px_rgb(0_0_0/0.35)]" style={{ aspectRatio: `1 / ${page.ratio}` }}>
          <canvas
            ref={(el) => {
              canvases.current[i] = el;
            }}
            role="img"
            aria-label={`Resume, page ${i + 1} of ${pages.length}`}
            className="block size-full"
          />
          {page.links.map((link, j) => (
            <a
              key={j}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.url}
              className="absolute rounded-sm hover:bg-black/5"
              style={{ left: `${link.left}%`, top: `${link.top}%`, width: `${link.width}%`, height: `${link.height}%` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
