import { aboutUsPageData } from "@/lib/site-pages-data";

export default function AboutUsPage() {
  const { eyebrow, title, description, highlights } = aboutUsPageData;

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
      <section className="space-y-6">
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

      <section className="mt-14 grid gap-6 sm:grid-cols-2">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-neutral-200 bg-white p-6"
          >
            <h2 className="text-xl font-semibold text-neutral-900">
              {item.title}
            </h2>
            <p className="mt-3 text-neutral-600">{item.body}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
