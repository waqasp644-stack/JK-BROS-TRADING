import { Instagram, Facebook, Mail } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/5 bg-navy-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid gap-12 md:grid-cols-3">
        <div>
          <h3 className="font-display font-bold text-lg text-ivory mb-3">
            JK Bros <span className="text-gradient-gold">Trading</span>
          </h3>
          <p className="text-sm text-muted leading-relaxed max-w-xs">
            Connecting quality products, reliable services, and trusted business
            relationships to create long-term value.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold tracking-[0.2em] text-gold-500 uppercase mb-4">
            Navigation
          </h4>
          <ul className="flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="text-sm text-muted hover:text-gold-300 transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold tracking-[0.2em] text-gold-500 uppercase mb-4">
            Get In Touch
          </h4>
          <a
            href="mailto:jkbrostrading@gmail.com"
            className="flex items-center gap-2 text-sm text-muted hover:text-gold-300 transition-colors duration-300 mb-5"
          >
            <Mail size={16} />
            jkbrostrading@gmail.com
          </a>

          {/* Social placeholders — replace href="#" with real URLs when available */}
          <div className="flex items-center gap-3">
            <span
              aria-disabled="true"
              title="Instagram link coming soon"
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted/50 cursor-not-allowed"
            >
              <Instagram size={16} />
            </span>
            <span
              aria-disabled="true"
              title="Facebook link coming soon"
              className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted/50 cursor-not-allowed"
            >
              <Facebook size={16} />
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <p className="text-center text-xs text-muted/70 py-6 px-6">
          © 2026 JK Bros Trading. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
