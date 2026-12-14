import { posts } from "@/content/site";
import { MaybeLink } from "../MaybeLink";
import { Section } from "../Section";

export function Posts() {
  return (
    <Section id="posts">
      <div className="stagger-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
        {posts.map((post, i) => (
          <MaybeLink key={i} url={post.url} className="card reveal flex min-h-[220px] flex-col gap-3.5 p-7">
            <p className="label">{post.date}</p>
            <h3 className="font-display text-[21px] leading-snug font-semibold">{post.title}</h3>
            <p className="flex-1 leading-relaxed text-mut">{post.excerpt}</p>
            <p className="label !text-acc">Read on LinkedIn ↗</p>
          </MaybeLink>
        ))}
      </div>
    </Section>
  );
}
