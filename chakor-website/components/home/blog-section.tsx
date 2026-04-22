import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "./arrow-up-right";
import { Container } from "./container";
import { SectionHeading } from "./section-heading";

const posts = [
  {
    image: "/blog/sentiment-analysis.png",
    meta: "Sania Saeed • 14 Jan 2022",
    title: "No-Code AI Application - Ultimate Tutorial",
    excerpt:
      "Step-by-step guide to integrating your pre-trained deep learning model into a Bubble.io application.",
  },
  {
    image: "/blog/bubble-app-optimization.png",
    meta: "Sania Saeed • 14 Jan 2022",
    title: "Bubble App Optimization",
    excerpt: "A detailed guide to cost-free optimizations to speed up your Bubble.io app.",
  },
  {
    image: "/blog/top-3-plugins.png",
    meta: "Hadia Saleem • 14 Jan 2022",
    title: "Top 3 Date/Time Plugins on Bubble",
    excerpt:
      "Take a deep dive into best Date/Time picker plugins on Bubble.io and understand their pros and cons.",
  },
] as const;

export function BlogSection() {
  return (
    <section id="blog" className="bg-chakor-surface py-16 sm:py-20">
      <Container className="flex flex-col gap-12 sm:gap-16">
        <SectionHeading
          eyebrow="Our Blog"
          title="Insights & Resources"
          description="Technical insights, build tips, and lessons from delivering 150+ products."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-2.5">
          {posts.map((post) => (
            <article key={post.title}>
              <Link
                href="#blog"
                className="group flex flex-col rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chakor-brand"
              >
                <div className="relative mb-6 h-[180px] w-full overflow-hidden rounded-xl bg-white">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    className="object-cover transition duration-300 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    unoptimized
                  />
                </div>

                <div className="flex flex-col gap-4 text-left">
                  <p className="text-[14px] font-semibold leading-5 text-[#747474]">{post.meta}</p>

                  <div className="flex items-start gap-2">
                    <h3 className="min-w-0 flex-1 text-[16px] font-bold leading-snug tracking-tight text-[#101828] transition-colors group-hover:text-chakor-brand">
                      {post.title}
                    </h3>
                    <span className="mt-0.5 shrink-0 text-[#101828] transition-colors group-hover:text-chakor-brand">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>

                  <p className="line-clamp-3 text-[14px] font-normal leading-[22px] text-[#667085]">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="flex justify-center pt-2">
          <Link
            href="#blog"
            className="group inline-flex h-[44px] items-center justify-center gap-0 overflow-hidden rounded-full bg-chakor-brand px-4 text-sm font-semibold leading-5 text-white shadow-sm transition-[background-color,gap,padding] duration-200 ease-out hover:gap-2 hover:bg-[#2D2D2D] hover:px-5 sm:px-6 sm:text-base sm:hover:px-7"
          >
            Read the Blog
            <span className="inline-flex w-0 max-w-0 overflow-hidden opacity-0 transition-[max-width,width,opacity,margin] duration-200 ease-out group-hover:ml-0 group-hover:w-[14px] group-hover:max-w-[14px] group-hover:opacity-100">
              <ArrowUpRight className="shrink-0 text-white" />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
