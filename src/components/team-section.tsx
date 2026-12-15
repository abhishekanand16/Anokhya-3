import Image from "next/image";

const posters = [
  {
    src: "/wrap/coordinators.jpg",
    width: 1985,
    height: 2807,
    caption: "Event coordinators",
    alt: "Anokhya 3.0 event coordinators poster for Picture to Prompt, Treasure Hunt, Valorant, and BGMI.",
  },
  {
    src: "/wrap/crews.jpg",
    width: 1985,
    height: 2807,
    caption: "Tech, social, marketing, design, and logistics",
    alt: "Anokhya 3.0 poster for the tech, social media, marketing, design, and logistics teams.",
  },
] as const;

export function TeamSection() {
  return (
    <section id="team" className="section py-20 sm:py-28">
      <div data-enter="reveal" className="mb-10 max-w-xl">
        <p className="eyebrow mb-3">Organizers</p>
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          The people who ran it
        </h2>
        <p className="mt-3 text-[var(--color-muted-foreground)]">
          Event coordinators and the crews behind the day.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {posters.map((poster) => (
          <figure key={poster.src} data-enter="reveal" className="glass-panel overflow-hidden">
            <a href={poster.src} target="_blank" rel="noreferrer" className="block bg-black/40">
              <span className="sr-only">Open the full poster (opens in a new tab). </span>
              <Image
                src={poster.src}
                alt={poster.alt}
                width={poster.width}
                height={poster.height}
                className="h-auto w-full"
                sizes="(min-width: 1024px) 36rem, 100vw"
              />
            </a>
            <figcaption className="px-5 py-4 text-sm font-medium text-[var(--color-foreground)]">
              {poster.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
