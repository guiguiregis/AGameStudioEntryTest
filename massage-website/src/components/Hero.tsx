export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-background to-sage-light/20" />

      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sage-light/15 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-terracotta/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-sage">
            Therapeutic Massage Studio
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-tight text-sage-dark md:text-6xl lg:text-7xl">
            Restore balance.
            <br />
            <span className="text-sage">Find your calm.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/70">
            Personalized massage therapy in a tranquil setting. Whether you need
            deep relief from tension or a moment of pure relaxation, we&apos;re
            here to help you feel your best.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-full bg-sage px-8 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-sage-dark"
            >
              Book an Appointment
            </a>
            <a
              href="#services"
              className="rounded-full border border-sage/30 px-8 py-3.5 text-center text-sm font-semibold text-sage transition-colors hover:border-sage hover:bg-sage/5"
            >
              View Services
            </a>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-sage-light/40 to-sage/30 shadow-2xl">
            <div className="flex h-full flex-col items-center justify-center p-12 text-center">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/30 backdrop-blur-sm">
                <svg
                  className="h-12 w-12 text-sage-dark"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                  />
                </svg>
              </div>
              <p className="font-serif text-3xl font-medium text-sage-dark">
                Your wellness journey starts here
              </p>
              <p className="mt-3 text-sm text-sage-dark/70">
                Licensed therapists · Private rooms · Flexible scheduling
              </p>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-lg">
            <p className="font-serif text-3xl font-semibold text-sage">500+</p>
            <p className="text-sm text-foreground/60">Happy clients this year</p>
          </div>
        </div>
      </div>
    </section>
  );
}
