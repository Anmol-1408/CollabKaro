import { termsOfServicePageData } from "@/lib/site-pages-data";

export default function TermsOfServicePage() {
  const { title, lastUpdated, sections } = termsOfServicePageData;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-neutral-900">{title}</h1>
      <p className="mt-4 text-neutral-600">Last updated: {lastUpdated}</p>

      <div className="mt-10 space-y-8 text-neutral-700">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-semibold text-neutral-900">
              {section.title}
            </h2>
            <p className="mt-2">{section.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
