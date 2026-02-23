import {ArrowUp } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative w-full py-8 sm:py-12 border-t border-[var(--border-color)]">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="text-xl sm:text-2xl font-bold font-['Bricolage_Grotesque'] text-[var(--white)]"
            data-cursor-expand
          >
            SHAHMEER<span className="text-[var(--lime)]">.</span>
          </a>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-[var(--gray)] text-sm sm:text-base hover:text-[var(--lime)] transition-colors duration-300 relative group"
                data-cursor-expand
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--lime)] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[var(--white)]/20 flex items-center justify-center text-[var(--white)] hover:bg-[var(--lime)] hover:border-[var(--lime)] hover:text-black transition-all duration-300"
            data-cursor-expand
          >
            <ArrowUp size={18} className="sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-[var(--gray)] text-xs sm:text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Shahmeer Sohail. All rights reserved.
          </p>
          <p className="text-[var(--gray)] text-xs sm:text-sm flex items-center gap-1">
            Designed & Built by Shahmeer Sohail
          </p>
        </div>
      </div>
    </footer>
  );
}
