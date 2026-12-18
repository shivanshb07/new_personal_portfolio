import Image from "next/image";
import { posts } from "@/content/site";
import { MaybeLink } from "../MaybeLink";
import { Section } from "../Section";

export function Posts() {
  return (
    <Section id="linkedin">
      <div className="stagger-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
        {posts.map((post, i) => (
          <MaybeLink
            key={i}
            url={post.url}
            className="card post-card reveal relative isolate flex min-h-[300px] flex-col justify-end gap-3 overflow-hidden p-7"
          >
            <Image
              src={post.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="post-photo -z-20 object-cover"
            />
            {/* Darkens the photo towards the bottom so the text stays readable in both themes. */}
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/60 to-black/10" />
            <p className="label !text-white/70">{post.date}</p>
            <h3 className="font-display text-[21px] leading-snug font-semibold text-white">{post.title}</h3>
            <p className="leading-relaxed text-white/80">{post.excerpt}</p>
            <p className="label !text-white">Read on LinkedIn ↗</p>
          </MaybeLink>
        ))}
      </div>
    </Section>
  );
}
