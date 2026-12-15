import Link from "next/link";
import { events } from "@/data/events";
import { site } from "@/data/site";
import { wrapStats } from "@/data/wrap";

const certificateLink =
  "btn bg-[var(--color-electric)] px-8 text-[var(--color-electric-ink)] shadow-[0_8px_24px_-8px_rgba(2,151,222,0.65)] hover:bg-[var(--color-electric-hover)] hover:shadow-[0_8px_28px_-6px_rgba(58,180,234,0.55)] focus-visible:outline-[var(--color-electric)] active:scale-[0.97]";

export function WrapSection() {
  return (
    <section id="wrapped" className="section py-20 sm:py-28">
      <div data-enter="reveal" className="mb-10 max-w-xl">
        <p className="eyebrow mb-3">Anokhya Wrapped</p>
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          The fest, in one sitting
        </h2>
        <p className="mt-3 text-[var(--color-muted-foreground)]">
          Four events. One Saturday. Here is the recap.
        </p>
      </div>

      <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
        {wrapStats.map((stat) => (
          <article
            key={stat.kicker}
            data-enter="reveal"
            className="glass-panel flex w-[78%] shrink-0 snap-center flex-col justify-between p-6 sm:w-auto sm:min-h-64"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--color-brand)] uppercase">
              {stat.kicker}
            </p>
            <p className="mt-8 text-5xl font-semibold tracking-tight text-[var(--color-gold)]">{stat.value}</p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted-foreground)]">{stat.detail}</p>
          </article>
        ))}
      </div>

      <div data-enter="reveal" className="glass-panel mt-4 p-2 sm:p-3">
        <p className="px-4 pt-3 pb-1 text-xs font-semibold tracking-[0.18em] text-[var(--color-muted-foreground)] uppercase">
          The set
        </p>
        <ol>
          {events.map((event) => (
            <li key={event.slug}>
              <Link
                href={`/events/${event.slug}`}
                className="flex items-center justify-between gap-4 rounded-2xl px-4 py-3.5 transition-colors hover:bg-white/[0.04]"
              >
                <span className="font-medium text-[var(--color-foreground)]">{event.name}</span>
                <span className="shrink-0 text-sm text-[var(--color-muted-foreground)]">
                  {event.category} · {event.prizePool}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>

      <div
        data-enter="reveal"
        className="glass-panel-raised mt-4 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8"
      >
        <div>
          <p className="text-lg font-semibold tracking-tight">Certificates are ready</p>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-[var(--color-muted-foreground)]">
            Open the folder and download yours.
          </p>
        </div>
        <a href={site.certificatesUrl} target="_blank" rel="noreferrer" className={certificateLink}>
          Download certificate
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
