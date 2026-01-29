import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Lock, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'The Problem', href: '/problem-statement' },
  { name: 'Science', href: '/scientific-basis' },
  { name: 'Technology', href: '/technology' },
  { name: 'Executive Summary', href: '/executive-summary' },
  { name: 'Contact', href: '/contact' },
];

const investorLinks = [
  { name: 'Financial Model', href: '/investor/financial' },
  { name: 'Documents', href: '/investor/documents' },
  { name: 'Investment Calculator', href: '/investor/calculator' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isInvestorDropdownOpen, setIsInvestorDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'glass py-3'
          : 'bg-transparent py-5'
      )}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:glow-cyan transition-all">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <div className="absolute -inset-1 bg-primary/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div>
            <span className="font-display font-bold text-xl gradient-text">AERO-PURGE</span>
            <span className="block text-[10px] text-muted-foreground uppercase tracking-widest">
              Atmospheric Intervention
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-lg transition-all',
                location.pathname === link.href
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              )}
            >
              {link.name}
            </Link>
          ))}

          {/* Investor Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsInvestorDropdownOpen(true)}
            onMouseLeave={() => setIsInvestorDropdownOpen(false)}
          >
            <button
              className={cn(
                'flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-all',
                location.pathname.startsWith('/investor')
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              )}
            >
              <Lock className="w-3.5 h-3.5" />
              Investor Portal
              <ChevronDown className={cn(
                'w-4 h-4 transition-transform',
                isInvestorDropdownOpen && 'rotate-180'
              )} />
            </button>

            <AnimatePresence>
              {isInvestorDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 mt-2 w-56 glass-card p-2"
                >
                  {investorLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
                    >
                      {link.name}
                    </Link>
                  ))}
                  <div className="border-t border-border my-2" />
                  <Link
                    to="/auth"
                    className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg text-primary hover:bg-primary/10 transition-all"
                  >
                    <Lock className="w-4 h-4" />
                    Sign In / Register
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-3">
          <Link to="/contact">
            <Button variant="outline" size="sm" className="neon-border-cyan">
              Request Briefing
            </Button>
          </Link>
          <Link to="/investor/portal">
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-cyan">
              Access Portal
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-muted/50 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-border"
          >
            <div className="container mx-auto px-6 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    'block px-4 py-3 rounded-lg text-sm font-medium transition-all',
                    location.pathname === link.href
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  )}
                >
                  {link.name}
                </Link>
              ))}

              <div className="border-t border-border my-3" />
              <p className="px-4 py-2 text-xs uppercase text-muted-foreground tracking-wider">
                Investor Portal
              </p>
              {investorLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
                >
                  <Lock className="w-4 h-4" />
                  {link.name}
                </Link>
              ))}

              <div className="flex flex-col gap-2 pt-4">
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full neon-border-cyan">
                    Request Briefing
                  </Button>
                </Link>
                <Link to="/investor/portal" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Access Portal
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
