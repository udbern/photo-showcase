export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 bg-secondary border-t border-gray-400">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <a href="#" className="font-serif text-xl tracking-wide text-foreground">
            Elena Moreau
          </a>

          <div className="flex items-center gap-10">
            <a
              href="#work"
              className="text-sm tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Work
            </a>
            <a
              href="#about"
              className="text-sm tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-sm tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </a>
          </div>

          <p className="text-sm text-muted-foreground">
            © {currentYear} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

