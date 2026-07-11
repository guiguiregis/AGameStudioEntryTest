const highlights = [
  {
    title: "Licensed Therapists",
    description: "All practitioners are state-licensed with 5+ years of experience.",
  },
  {
    title: "Private Rooms",
    description: "Individual treatment rooms with adjustable lighting and calming music.",
  },
  {
    title: "Flexible Scheduling",
    description: "Open 7 days a week with evening and weekend appointments available.",
  },
  {
    title: "Clean & Safe",
    description: "Fresh linens every session, hospital-grade sanitization between clients.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-sage/20 to-terracotta/20">
              <div className="flex h-full flex-col items-center justify-center p-12">
                <p className="font-serif text-6xl font-semibold text-sage-dark">10+</p>
                <p className="mt-2 text-lg text-foreground/60">Years of experience</p>
                <div className="mt-8 h-px w-16 bg-sage/30" />
                <p className="mt-8 max-w-xs text-center text-sm leading-relaxed text-foreground/60">
                  Founded with a simple mission: make professional massage therapy
                  accessible, welcoming, and deeply restorative.
                </p>
              </div>
            </div>
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-2xl bg-terracotta/20" />
            <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-2xl bg-sage/10" />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sage">
              About Us
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-sage-dark md:text-5xl">
              A sanctuary for healing
            </h2>
            <p className="mt-6 leading-relaxed text-foreground/70">
              Serenity Massage Studio was created as a peaceful escape from the
              everyday. We believe massage is more than a luxury — it&apos;s essential
              self-care that supports your physical and mental well-being.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/70">
              From the moment you walk in, you&apos;ll feel the difference. Soft
              lighting, natural scents, and attentive therapists who listen to
              what your body needs.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item.title}>
                  <h3 className="font-medium text-sage-dark">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
