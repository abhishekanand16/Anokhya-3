import { site } from "@/data/site";

export function AboutSection() {
  return (
    <section className="section py-20 sm:py-28">
      <div data-enter="reveal" className="grid gap-10 sm:grid-cols-3 sm:items-start">
        <div>
          <p className="eyebrow mb-3">About the fest</p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Four events. One day. Wrapped.
          </h2>
        </div>

        <p className="text-balance text-lg leading-relaxed text-[var(--color-muted-foreground)] sm:col-span-2">
          {site.name} was the tech fest of the {site.organizer.department} at {site.organizer.college}.
          Four events, one Saturday, and teams that stayed with it to the end. The day is done, and the
          certificates are out.
        </p>
      </div>
    </section>
  );
}
