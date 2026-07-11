const services = [
  {
    name: "Swedish Massage",
    duration: "60 / 90 min",
    price: "From $85",
    description:
      "Classic relaxation massage using long, flowing strokes to ease muscle tension and improve circulation.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
      />
    ),
  },
  {
    name: "Deep Tissue",
    duration: "60 / 90 min",
    price: "From $95",
    description:
      "Focused pressure targeting chronic muscle knots and deep-seated tension for lasting relief.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
      />
    ),
  },
  {
    name: "Hot Stone",
    duration: "75 min",
    price: "From $110",
    description:
      "Heated basalt stones placed on key points melt away stress while gentle massage soothes the body.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
      />
    ),
  },
  {
    name: "Aromatherapy",
    duration: "60 min",
    price: "From $90",
    description:
      "Essential oil blends customized to your needs — lavender for calm, eucalyptus for clarity.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
      />
    ),
  },
  {
    name: "Sports Massage",
    duration: "60 / 90 min",
    price: "From $100",
    description:
      "Designed for active bodies — improves flexibility, speeds recovery, and prevents injury.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
      />
    ),
  },
  {
    name: "Prenatal Massage",
    duration: "60 min",
    price: "From $95",
    description:
      "Gentle, side-lying techniques to relieve back pain, swelling, and stress during pregnancy.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-sage">
            Our Services
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-sage-dark md:text-5xl">
            Treatments tailored to you
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/70">
            Every session begins with a brief consultation so your therapist can
            customize pressure, focus areas, and techniques to your needs.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.name}
              className="group rounded-2xl bg-background p-8 transition-shadow hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-sage/10 text-sage transition-colors group-hover:bg-sage group-hover:text-white">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  {service.icon}
                </svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-sage-dark">
                {service.name}
              </h3>
              <div className="mt-2 flex items-center gap-3 text-sm text-foreground/50">
                <span>{service.duration}</span>
                <span className="h-1 w-1 rounded-full bg-foreground/30" />
                <span className="font-medium text-terracotta">{service.price}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
