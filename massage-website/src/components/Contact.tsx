"use client";

import { FormEvent, useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sage">
              Get in Touch
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-sage-dark md:text-5xl">
              Book your session
            </h2>
            <p className="mt-6 leading-relaxed text-foreground/70">
              Ready to feel better? Fill out the form and we&apos;ll get back to
              you within 24 hours to confirm your appointment.
            </p>

            <dl className="mt-10 space-y-6">
              <div>
                <dt className="text-sm font-medium text-sage">Address</dt>
                <dd className="mt-1 text-foreground/70">
                  123 Wellness Lane, Suite 200
                  <br />
                  Portland, OR 97201
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-sage">Phone</dt>
                <dd className="mt-1">
                  <a
                    href="tel:+15035550123"
                    className="text-foreground/70 transition-colors hover:text-sage"
                  >
                    (503) 555-0123
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-sage">Hours</dt>
                <dd className="mt-1 text-foreground/70">
                  Mon – Fri: 9am – 8pm
                  <br />
                  Sat – Sun: 10am – 6pm
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-sage">Email</dt>
                <dd className="mt-1">
                  <a
                    href="mailto:hello@serenitymassage.com"
                    className="text-foreground/70 transition-colors hover:text-sage"
                  >
                    hello@serenitymassage.com
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl bg-cream p-8 md:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sage/10">
                  <svg
                    className="h-8 w-8 text-sage"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-sage-dark">
                  Thank you!
                </h3>
                <p className="mt-2 text-foreground/70">
                  We&apos;ll be in touch shortly to confirm your appointment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-sage-dark">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="mt-1.5 w-full rounded-xl border border-cream-dark bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-sage focus:ring-1 focus:ring-sage"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-sage-dark">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="mt-1.5 w-full rounded-xl border border-cream-dark bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-sage focus:ring-1 focus:ring-sage"
                    placeholder="jane@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-sage-dark">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="mt-1.5 w-full rounded-xl border border-cream-dark bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-sage focus:ring-1 focus:ring-sage"
                    placeholder="(503) 555-0123"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-sage-dark">
                    Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    className="mt-1.5 w-full rounded-xl border border-cream-dark bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-sage focus:ring-1 focus:ring-sage"
                  >
                    <option value="">Select a service</option>
                    <option value="swedish">Swedish Massage</option>
                    <option value="deep-tissue">Deep Tissue</option>
                    <option value="hot-stone">Hot Stone</option>
                    <option value="aromatherapy">Aromatherapy</option>
                    <option value="sports">Sports Massage</option>
                    <option value="prenatal">Prenatal Massage</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-sage-dark">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="mt-1.5 w-full resize-none rounded-xl border border-cream-dark bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-sage focus:ring-1 focus:ring-sage"
                    placeholder="Preferred date/time, areas of focus, or any questions..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-sage py-3.5 text-sm font-semibold text-white transition-colors hover:bg-sage-dark"
                >
                  Request Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
