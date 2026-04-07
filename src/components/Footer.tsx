'use client';

export default function Footer() {
  return (
    <footer className="bg-navy-dark border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="19" stroke="#E8C547" strokeWidth="2" />
                <path d="M25 8v18c0 3.314-2.686 6-6 6s-6-2.686-6-6 2.686-6 6-6c1.5 0 2.873.554 3.923 1.467L25 8z" fill="#E8C547" />
                <path d="M25 8l3-1.5v8L25 16V8z" fill="#E8C547" opacity="0.7" />
              </svg>
              <span className="font-heading text-lg font-bold text-cream">Resonance</span>
            </div>
            <p className="text-cream/50 text-sm leading-relaxed">
              Dubai&apos;s premier music academy. Nurturing musicians of all ages
              since 2016.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {['Courses', 'Teachers', 'Pricing', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-cream/50 hover:text-gold text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Instruments */}
          <div>
            <h4 className="text-gold font-semibold text-sm uppercase tracking-wider mb-4">
              Instruments
            </h4>
            <ul className="space-y-2">
              {['Piano', 'Guitar', 'Violin', 'Vocals', 'Drums', 'Music Theory'].map((inst) => (
                <li key={inst}>
                  <a
                    href="#courses"
                    className="text-cream/50 hover:text-gold text-sm transition-colors"
                  >
                    {inst}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-cream/50">
              <li>
                Suite 1204, Cluster Y<br />
                Jumeirah Lake Towers, Dubai
              </li>
              <li>
                <a href="tel:+971585324519" className="hover:text-gold transition-colors">
                  +971 58 532 4519
                </a>
              </li>
              <li>
                <a href="mailto:hello@resonancemusic.ae" className="hover:text-gold transition-colors">
                  hello@resonancemusic.ae
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/971585324519"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/30 text-sm">
            © {new Date().getFullYear()} Resonance Music Academy. All rights reserved.
          </p>
          <p className="text-cream/30 text-sm">
            Designed by{' '}
            <a
              href="https://webvanguard.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/50 hover:text-gold transition-colors"
            >
              Web Vanguard
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
