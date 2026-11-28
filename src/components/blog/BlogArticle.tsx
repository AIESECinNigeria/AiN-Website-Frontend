import Link from "next/link";
import BlogImage from "@/components/blog/BlogImage";
import BlogRichText from "@/components/blog/BlogRichText";
import { youtubeEmbedUrl } from "@/lib/blog/content";
import type { BlogContentSection, BlogPost } from "@/lib/blog/types";
import ArticleShare from "./ArticleShare";

export default function BlogArticle({ article, related }: { article: BlogPost; related: BlogPost[] }) {
  return (
    <article className="bg-white px-4 pt-[50px] pb-10 lg:bg-aiesec-section lg:px-20 lg:pt-[60px] lg:pb-0">
      <div className="mx-auto w-full max-w-[1352px]">
        <Link
          href="/blog"
          aria-label="Back to blog"
          className="mb-5 flex h-11 w-11 items-center justify-center gap-[5px] rounded-[40px] bg-[#F0F0F0] text-aiesec-gray transition-colors hover:bg-gray-200 lg:mb-[30px] lg:w-[93px] lg:border lg:border-[#CCCCCC] lg:px-[15px] lg:text-aiesec-heading"
        >
          <ChevronLeftIcon className="size-6 shrink-0" />
          <span className="hidden lg:inline">Back</span>
        </Link>

        <div className="flex flex-col items-start gap-5 lg:flex-row lg:items-end lg:gap-16">
          <div className="flex w-full flex-col items-start gap-[10px] lg:flex-1 lg:gap-[15px]">
            <p className="flex flex-wrap items-center gap-[5px] text-[14px] font-medium leading-[150%] tracking-[-0.01em] text-aiesec-gray lg:text-base">
              {article.publishedDate && <span>Published {article.publishedDate}</span>}
              <span className="inline-flex items-center gap-[5px] whitespace-nowrap">
                {article.publishedDate && <span aria-hidden="true">·</span>}
                {article.readingMinutes} {article.readingMinutes === 1 ? "min" : "mins"} read
              </span>
            </p>

            <div className="flex w-full flex-col items-start gap-[5px] lg:gap-[15px]">
              <h1 className="text-[24px] font-extrabold leading-[135%] tracking-[-0.01em] text-aiesec-heading lg:text-[60px] lg:font-bold lg:leading-[72px] lg:tracking-[-0.02em]">
                {article.title}
              </h1>

              <div className="text-[14px] font-medium leading-[150%] tracking-[-0.01em] text-aiesec-gray lg:text-[20px]">
                {article.caption.length > 0 ? <BlogRichText value={article.caption} /> : <p>{article.excerpt}</p>}
              </div>

              <p className="text-[14px] font-semibold italic leading-5 tracking-[-0.01em] text-aiesec-gray lg:text-lg lg:leading-6">
                {article.author}
              </p>
            </div>
          </div>
          <div className="w-full lg:w-[326px] lg:shrink-0">
            <ArticleShare slug={article.slug} title={article.title} />
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-[20px] lg:mt-10">
          <BlogImage
            image={article.coverImage}
            alt={article.title}
            sizes="(max-width: 1023px) calc(100vw - 32px), calc(100vw - 160px)"
            loading="eager"
            className="aspect-[358/220] w-full object-cover lg:aspect-[1352/500]"
          />
        </div>

        <div className="mt-[14px] flex flex-col gap-6 text-base font-medium leading-[150%] tracking-[-0.01em] text-aiesec-neutral-800 lg:mt-10 lg:gap-8 lg:text-[20px] lg:leading-[170%]">
          {article.content.map((section, index) => (
            <ContentSection key={section._key ?? index} section={section} />
          ))}
        </div>

        <div className="mt-10 lg:hidden">
          <ArticleShare slug={article.slug} title={article.title} />
        </div>
      </div>

      {related.length > 0 && <section className="-mx-4 mt-[30px] flex flex-col gap-6 bg-white px-4 py-0 lg:mx-0 lg:mt-[72px] lg:gap-12 lg:px-0 lg:py-[84px]">
        <h2 className="text-[24px] font-extrabold leading-[135%] tracking-[-0.01em] text-aiesec-blue lg:text-[48px] lg:leading-[120%]">
          Related Articles
        </h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
          {related.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block pb-[5px] lg:pb-0">
              <div className="overflow-hidden rounded-[20px]">
                <BlogImage
                  image={post.coverImage}
                  alt={post.title}
                  className="aspect-[358/200] w-full object-cover lg:aspect-[434.67/281]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-[6px] text-[14px] italic leading-5 tracking-[-0.01em] text-aiesec-gray lg:mt-4 lg:text-base lg:leading-6">
                <span className="flex-1 font-normal">{post.author}</span>
                <span className="shrink-0 font-medium not-italic">{post.date}</span>
              </div>
              <h3 className="mt-2 text-[20px] font-semibold leading-[120%] text-aiesec-heading lg:text-2xl lg:font-bold lg:leading-8">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-base font-medium leading-[150%] tracking-[-0.01em] text-aiesec-gray">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>}
    </article>
  );
}

function ContentSection({ section }: { section: BlogContentSection }) {
  switch (section._type) {
    case "paragraph":
      return <div className="flex flex-col gap-6 lg:gap-8"><BlogRichText value={section.text ?? []} /></div>;
    case "subtitle":
      return <h3 className="text-xl font-bold leading-[1.333] lg:text-2xl">{section.subtitle}</h3>;
    case "imageSection":
      return (
        <figure>
          <BlogImage image={section.image} alt={section.caption ?? ""} sizes="(max-width: 1023px) calc(100vw - 32px), calc(100vw - 160px)" className="h-auto w-full rounded-[20px]" />
          {section.caption && <figcaption className="mt-2 text-sm italic text-aiesec-gray">{section.caption}</figcaption>}
        </figure>
      );
    case "youtubeVideo": {
      const src = youtubeEmbedUrl(section.videoId);
      return src ? (
        <iframe
          src={src}
          title={section.title || section.caption || "YouTube video"}
          className="aspect-video w-full rounded-[20px] border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : null;
    }
    default:
      return null;
  }
}

function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
