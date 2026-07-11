export default function Footer() {
  return (
    <footer className="border-t border-cream-dark bg-cream py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <p className="font-serif text-xl font-semibold text-sage-dark">Serenity</p>
            <p className="mt-1 text-sm text-foreground/50">
              Therapeutic massage for body and mind.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            <a
              href="#services"
              className="text-sm text-foreground/60 transition-colors hover:text-sage"
            >
              Services
            </a>
            <a
              href="#about"
              className="text-sm text-foreground/60 transition-colors hover:text-sage"
            >
              About
            </a>
            <a
              href="#testimonials"
              className="text-sm text-foreground/60 transition-colors hover:text-sage"
            >
              Reviews
            </a>
            <a
              href="#contact"
              className="text-sm text-foreground/60 transition-colors hover:text-sage"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-cream-dark pt-8 text-center text-sm text-foreground/40">
          <p>&copy; {new Date().getFullYear()} Serenity Massage Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
