const testimonials = [
  {
    quote:
      "I've been coming here monthly for over a year. The deep tissue sessions have completely changed how my back feels. The therapists really know what they're doing.",
    name: "Sarah M.",
    service: "Deep Tissue Client",
  },
  {
    quote:
      "The most relaxing experience I've ever had. The hot stone massage melted away weeks of stress. I left feeling like a completely different person.",
    name: "James R.",
    service: "Hot Stone Client",
  },
  {
    quote:
      "As a runner, the sports massage here has been a game-changer for my recovery. Professional, knowledgeable, and the space is so calming.",
    name: "Emily K.",
    service: "Sports Massage Client",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-sage-dark py-24 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-sage-light">
            Testimonials
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">
            What our clients say
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.name}
              className="rounded-2xl bg-white/5 p-8 backdrop-blur-sm"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className="h-4 w-4 text-terracotta"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm leading-relaxed text-white/80">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <footer className="mt-6">
                <p className="font-medium">{testimonial.name}</p>
                <p className="text-sm text-white/50">{testimonial.service}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
