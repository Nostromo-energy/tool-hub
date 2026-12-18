import { NostromoLogo } from "@/components/NostromoLogo";
import { tools } from "@/data/tools";
import { withBase } from "@/lib/paths";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <header className="mb-10">
        <NostromoLogo className="h-9 w-auto" />
        <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          Tool Hub
        </h1>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          A curated index of standalone tools and artifacts.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => {
          return (
            <a
              key={tool.slug}
              href={withBase(tool.href)}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-neutral-300 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-base font-medium group-hover:underline">
                  {tool.title}
                </h2>
                <span
                  aria-label="opens in new tab"
                  className="text-xs text-neutral-400"
                >
                  ↗
                </span>
              </div>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                {tool.description}
              </p>
              {tool.tags && tool.tags.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {tool.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </a>
          );
        })}
      </section>
    </main>
  );
}
