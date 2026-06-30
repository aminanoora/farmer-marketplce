import { Heart } from "lucide-react";

interface FooterProps {
  onLinkClick?: (link: string) => void;
}

export default function Footer({ onLinkClick }: FooterProps) {
  const shopLinks = ["All Produce", "Monthly Box", "Gift Cards", "Offers"];
  const aboutLinks = ["Our Story", "The Farmers", "Sustainability", "Careers"];
  const supportLinks = ["Contact Us", "Delivery Info", "FAQ", "Privacy Policy"];

  return (
    <footer className="bg-cream-container py-12 border-t border-outline-variant font-sans">
      <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <h4 className="font-serif text-2xl font-bold text-primary mb-6">
            Krishi Market
          </h4>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            Connecting you directly to the roots. Fresh, organic, and honest food sourced directly from nearby fields to your family's table.
          </p>
        </div>

        <div>
          <h5 className="font-sans text-xs font-extrabold uppercase tracking-widest text-primary mb-4">
            Shop
          </h5>
          <ul className="space-y-2.5 text-sm text-on-surface-variant">
            {shopLinks.map((link) => (
              <li key={link}>
                <button
                  onClick={() => onLinkClick(link)}
                  className="hover:text-primary hover:underline transition-all cursor-pointer text-left"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="font-sans text-xs font-extrabold uppercase tracking-widest text-primary mb-4">
            About
          </h5>
          <ul className="space-y-2.5 text-sm text-on-surface-variant">
            {aboutLinks.map((link) => (
              <li key={link}>
                <button
                  onClick={() => onLinkClick(link)}
                  className="hover:text-primary hover:underline transition-all cursor-pointer text-left"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="font-sans text-xs font-extrabold uppercase tracking-widest text-primary mb-4">
            Support
          </h5>
          <ul className="space-y-2.5 text-sm text-on-surface-variant">
            {supportLinks.map((link) => (
              <li key={link}>
                <button
                  onClick={() => onLinkClick(link)}
                  className="hover:text-primary hover:underline transition-all cursor-pointer text-left"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 mt-12 pt-8 border-t border-outline-variant/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant font-medium">
        <div>
          © 2026 Krishi Market. Supporting local agriculture.
        </div>
        <div className="flex items-center gap-1">
          Made with <Heart className="h-3 w-3 text-red-500 fill-current animate-pulse" /> for sustainable farming communities.
        </div>
      </div>
    </footer>
  );
}
