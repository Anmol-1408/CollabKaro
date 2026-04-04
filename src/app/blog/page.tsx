import Link from "next/link";
import { getAllPosts } from "@/lib/blog-data";
import { blogPageData } from "@/lib/site-pages-data";

export default function BlogPage() {
  const posts = getAllPosts();
  const { eyebrow, title, description, readMoreLabel } = blogPageData;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <section className="space-y-5">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
          {eyebrow}
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-3xl text-lg leading-8 text-neutral-600">
          {description}
        </p>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.slug} className="rounded-2xl border border-neutral-200 bg-white p-6 transition hover:shadow-md">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">{post.category}</p>
            <h2 className="mt-3 text-2xl font-semibold text-neutral-900">{post.title}</h2>
            <p className="mt-3 text-neutral-600">{post.excerpt}</p>
            <div className="mt-5 flex items-center gap-3 text-sm text-neutral-500">
              <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-6 inline-flex rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700"
            >
              {readMoreLabel}
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
