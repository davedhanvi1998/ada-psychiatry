import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types/content";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Blog teaser card; the title link is stretched over the whole card. */
function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative has-focus-visible:outline-2 has-focus-visible:outline-offset-8 has-focus-visible:outline-gold">
      <div className="overflow-hidden rounded-[13px]">
        <Image
          src={post.image}
          alt=""
          sizes="(min-width: 1024px) 335px, (min-width: 640px) 46vw, 92vw"
          placeholder="blur"
          className="aspect-[335/172] w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
        />
      </div>
      {/* Fixed two-line block keeps "Read More" aligned across cards. */}
      <h3 className="mt-3.5 flex min-h-[60px] items-center font-serif text-lg leading-[30px] font-bold md:text-xl">
        <Link
          href={post.href}
          className="line-clamp-2 transition-colors duration-300 outline-none group-hover:text-gold after:absolute after:inset-0 after:content-['']"
        >
          {post.title}
        </Link>
      </h3>
      <span
        aria-hidden
        className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-goldenrod"
      >
        Read More
        <ArrowRightIcon className="size-4 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
      </span>
    </article>
  );
}

/** "Recent Blogs": three teaser cards. */
export function RecentBlogs({ posts }: { posts: BlogPost[] }) {
  return (
    <section aria-labelledby="blogs-heading" className="bg-cream pt-12 pb-20 md:pt-[70px] md:pb-20">
      <div className="container-content">
        <Reveal>
          <SectionHeading id="blogs-heading">Recent Blogs</SectionHeading>
        </Reveal>
        <ul className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-12 lg:grid-cols-3 xl:gap-x-[87px]">
          {posts.map((post, index) => (
            <li key={post.title}>
              <Reveal delay={index * 0.1}>
                <BlogCard post={post} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
