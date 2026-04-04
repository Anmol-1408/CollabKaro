import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog-data";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
        {post.category}
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        {post.title}
      </h1>
      <div className="mt-5 flex items-center gap-3 text-sm text-neutral-500">
        <span>{post.author}</span>
        <span>•</span>
        <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
        <span>•</span>
        <span>{post.readTime}</span>
      </div>

      <article className="mt-10 space-y-6 text-lg leading-8 text-neutral-700">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>
    </main>
  );
}
