import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Lock,
  FileText,
  Calculator,
  TrendingUp,
  Shield,
  ArrowRight,
  LogOut,
  User,
  CheckCircle2
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { PageHeader } from '@/components/ui/SectionHeader';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import type { User as SupabaseUser, Session } from '@supabase/supabase-js';

const portalFeatures = [
  {
    title: 'Financial Model',
    description: 'Detailed 3-phase investment roadmap with IRR projections',
    icon: TrendingUp,
    href: '/investor/financial',
    locked: false,
  },
  {
    title: 'Document Library',
    description: 'Access full DPR, technical specs, and risk assessments',
    icon: FileText,
    href: '/investor/documents',
    locked: true,
  },
  {
    title: 'Investment Calculator',
    description: 'Interactive ROI projections based on your investment',
    icon: Calculator,
    href: '/investor/calculator',
    locked: false,
  },
  {
    title: 'Sign NDA',
    description: 'Digital NDA signing for sensitive document access',
    icon: Shield,
    href: '/investor/nda',
    locked: true,
  },
];

import techBg from '@/assets/tech_bg.png';

export default function InvestorPortal() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground backgroundImage={techBg} />
      <Navbar />

      <PageHeader
        badge="Secure Access"
        title="Investor Portal"
        subtitle="Access exclusive resources, documentation, and investment tools"
      />

      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          {user ? (
            <>
              {/* User info bar */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
              >
                <GlassCard padding="sm" className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">{user.user_metadata?.full_name || 'Investor'}</div>
                      <div className="text-sm text-muted-foreground">{user.email}</div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-neon-green/10 text-neon-green text-xs">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </GlassCard>
              </motion.div>

              {/* Portal features */}
              <div className="grid md:grid-cols-2 gap-6">
                {portalFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link to={feature.href}>
                      <GlassCard hover className="h-full relative overflow-hidden group">
                        {feature.locked && (
                          <div className="absolute top-4 right-4">
                            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-neon-amber/10 text-neon-amber text-xs">
                              <Lock className="w-3 h-3" />
                              NDA Required
                            </div>
                          </div>
                        )}

                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:glow-cyan transition-all">
                            <feature.icon className="w-7 h-7 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                              {feature.title}
                            </h3>
                            <p className="text-muted-foreground text-sm">{feature.description}</p>
                          </div>
                          <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </div>
                      </GlassCard>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Quick stats */}
              <div className="mt-12 grid md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Investment', value: 'USD 172M' },
                  { label: 'Project IRR', value: '18.3%' },
                  { label: 'NPV', value: 'USD 340M' },
                  { label: 'Payback', value: '4.2 Years' },
                ].map((stat) => (
                  <GlassCard key={stat.label} padding="sm" className="text-center">
                    <div className="font-display text-2xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </GlassCard>
                ))}
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto text-center"
            >
              <GlassCard variant="neon" padding="lg">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Lock className="w-10 h-10 text-primary" />
                </div>
                <h2 className="font-display text-2xl font-bold mb-4">
                  Secure Investor Access
                </h2>
                <p className="text-muted-foreground mb-8">
                  Please log in or create an account to access exclusive investor
                  resources, documentation, and investment tools.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/auth">
                    <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 glow-cyan">
                      Login / Register
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
