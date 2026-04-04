import Link from "next/link";
import { partnershipsPageData } from "@/lib/site-pages-data";

export default function PartnershipsPage() {
  const { eyebrow, title, description, plans, cta } = partnershipsPageData;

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

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-neutral-900">{plan.title}</h2>
            <p className="mt-3 text-neutral-600">{plan.summary}</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-700">
              {plan.benefits.map((benefit) => (
                <li key={benefit}>• {benefit}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="mt-12 rounded-2xl bg-neutral-900 p-8 text-white">
        <h2 className="text-2xl font-semibold">{cta.title}</h2>
        <p className="mt-2 max-w-2xl text-neutral-300">
          {cta.description}
        </p>
        <Link
          href={cta.href}
          className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 font-medium text-neutral-900 transition hover:bg-neutral-200"
        >
          {cta.label}
        </Link>
      </section>
    </main>
  );
}
