import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-card/50 border-t border-border">
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
                <Zap className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="font-display font-bold text-lg gradient-text">AERO-PURGE</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A new class of public infrastructure — in the air, for life on the ground. 
              Revolutionary atmospheric intervention for sustainable urban futures.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-muted/50 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-muted/50 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'Executive Summary', href: '/executive-summary' },
                { name: 'Technology', href: '/technology' },
                { name: 'AQI Dashboard', href: '/aqi-dashboard' },
                { name: 'Implementation', href: '/implementation' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Investor Resources */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Investor Resources</h4>
            <ul className="space-y-2">
              {[
                { name: 'Financial Model', href: '/investor/financial' },
                { name: 'Document Library', href: '/investor/documents' },
                { name: 'Investment Calculator', href: '/investor/calculator' },
                { name: 'Sign NDA', href: '/investor/nda' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-foreground">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  New Delhi, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a
                  href="mailto:investors@aero-purge.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  investors@aero-purge.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a
                  href="tel:+911234567890"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  +91 (123) 456-7890
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Aero-Purge. All rights reserved. Confidential.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Terms of Use
            </Link>
            <Link to="/investor/nda" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              NDA Agreement
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
