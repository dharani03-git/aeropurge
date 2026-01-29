import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Wind,
  Shield,
  TrendingUp,
  Zap,
  Target,
  HeartPulse,
  Leaf,
  ChevronRight,
  Play,
  Building2,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatCard } from '@/components/ui/StatCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';

const stats = [
  { value: '30-50%', label: 'PM2.5 Reduction', sublabel: 'Target efficiency', icon: Target, variant: 'primary' as const },
  { value: '8.3:1', label: 'Health ROI', sublabel: 'Return on investment', icon: HeartPulse, variant: 'success' as const },
  { value: '15,000+', label: 'Lives Saved', sublabel: 'Annually at full scale', icon: Shield, variant: 'primary' as const },
  { value: '100%', label: 'Solar Electric', sublabel: 'Zero emissions', icon: Leaf, variant: 'success' as const },
];

const features = [
  {
    icon: Wind,
    title: 'Altitude-Targeted Intervention',
    description: 'First system to target the 400-900m inversion layer where 60-75% of PM2.5 mass accumulates during pollution episodes.',
  },
  {
    icon: Zap,
    title: 'Solar-Electric Propulsion',
    description: '8,000m² photovoltaic arrays generating 800kW for 100% clean, sustainable operation with zero operational emissions.',
  },
  {
    icon: Building2,
    title: '3-Stage Filtration',
    description: 'Advanced cyclonic separators, HEPA filters, and electrostatic precipitators achieving 95%+ particle removal efficiency.',
  },
  {
    icon: Globe,
    title: 'AI Fleet Coordination',
    description: '4D Atmospheric Intelligence engine with GAT-powered inversion boundary detection for optimal positioning.',
  },
];

import homeBg from '@/assets/home_bg.png';

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground backgroundImage={homeBg} />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Hero background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 pt-20">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-primary font-medium">Investor Portal • Confidential</span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              A New Class of{' '}
              <span className="gradient-text">Public Infrastructure</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-4 font-light"
            >
              In the air, for life on the ground
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-muted-foreground/80 max-w-3xl mx-auto mb-10"
            >
              Aero-Purge deploys solar-electric airships at 400-900m altitude to filter
              60-75% of Delhi's PM2.5 pollution trapped in the atmospheric inversion layer—
              where ground-based solutions cannot reach.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            >
              <Link to="/investor/portal">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-cyan group">
                  Access Investor Portal
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/executive-summary">
                <Button size="lg" variant="outline" className="neon-border-cyan group">
                  <Play className="w-4 h-4 mr-2" />
                  Executive Summary
                </Button>
              </Link>
            </motion.div>

            {/* Airship visualization placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="relative max-w-4xl mx-auto"
            >
              <div className="aspect-video rounded-2xl glass-panel overflow-hidden border border-primary/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center animate-pulse-glow">
                      <Wind className="w-16 h-16 text-primary" />
                    </div>
                    <p className="text-muted-foreground">AP-1 "Vayu Vaahan" Airship</p>
                    <p className="text-sm text-muted-foreground/60">95m Length • 3-Stage Filtration • Solar-Electric</p>
                  </div>
                </div>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs uppercase tracking-wider">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-primary/30 flex justify-center pt-2"
            >
              <div className="w-1.5 h-3 rounded-full bg-primary" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatCard
                key={stat.label}
                value={stat.value}
                label={stat.label}
                sublabel={stat.sublabel}
                icon={stat.icon}
                variant={stat.variant}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* The Crisis Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="The Problem"
            title="The Altitude Gap"
            subtitle="Current interventions fail because they only address pollution at ground level—ignoring the massive reservoir of particulates trapped in the atmospheric inversion layer."
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center mt-12">
            {/* Left: Atmosphere visualization */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square max-w-md mx-auto relative">
                {/* Altitude layers visualization */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden glass-panel">
                  {/* Ground layer */}
                  <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-destructive/20 to-transparent flex items-end justify-center pb-4">
                    <span className="text-xs text-destructive">0-50m: 25-30% PM2.5</span>
                  </div>
                  {/* Inversion layer */}
                  <div className="absolute top-1/4 left-0 right-0 h-1/2 bg-gradient-to-b from-primary/30 via-primary/20 to-transparent flex items-center justify-center border-y border-primary/30">
                    <div className="text-center">
                      <span className="text-primary font-semibold block">400-900m</span>
                      <span className="text-primary text-2xl font-bold block">60-75% PM2.5</span>
                      <span className="text-xs text-muted-foreground">Target Zone</span>
                    </div>
                  </div>
                  {/* Upper atmosphere */}
                  <div className="absolute top-0 left-0 right-0 h-1/4 flex items-start justify-center pt-4">
                    <span className="text-xs text-muted-foreground">Clean Air</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Problem explanation */}
            <div className="space-y-6">
              <GlassCard>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-destructive/20 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-2">Failed Interventions</h3>
                    <p className="text-muted-foreground text-sm">
                      Smog towers, water sprinklers, and odd-even policies only address ground-level pollution—
                      missing 60-75% of the problem suspended above.
                    </p>
                  </div>
                </div>
              </GlassCard>

              <GlassCard>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-neon-amber/20 flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-neon-amber" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-2">Delhi's Air Crisis</h3>
                    <p className="text-muted-foreground text-sm">
                      Annual AQI exceeds 400+ during winter months. 1.67 million premature deaths in India (2019).
                      Delhi alone faces USD 4.4 billion in annual health damages.
                    </p>
                  </div>
                </div>
              </GlassCard>

              <GlassCard variant="neon">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-2">The Aero-Purge Solution</h3>
                    <p className="text-muted-foreground text-sm">
                      Solar-electric airships positioned at 400-900m altitude to intercept pollution
                      at its source—the atmospheric inversion layer.
                    </p>
                  </div>
                </div>
              </GlassCard>

              <div className="pt-4">
                <Link to="/problem-statement">
                  <Button variant="outline" className="w-full neon-border-cyan group">
                    Read Full Problem Statement
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Features */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Technology"
            title="Revolutionary Innovation"
            subtitle="The AP-1 'Vayu Vaahan' represents a paradigm shift in atmospheric intervention—combining aerospace engineering with advanced filtration technology."
          />

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {features.map((feature, index) => (
              <GlassCard key={feature.title} hover>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-xl mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/technology">
              <Button variant="outline" size="lg" className="neon-border-cyan group">
                Explore Full Technology Stack
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Investment CTA Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl glass-panel p-12 lg:p-16">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />

            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <span className="text-xs text-primary font-medium uppercase tracking-wider">Investment Opportunity</span>
                </div>

                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  USD 172M for <span className="gradient-text">50-Airship Fleet</span>
                </h2>

                <p className="text-lg text-muted-foreground mb-8">
                  18.3% IRR • 4.2-Year Payback • USD 340M NPV
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/investor/portal">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 glow-cyan">
                      Access Full DPR
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Link to="/investor/calculator">
                    <Button size="lg" variant="outline" className="neon-border-cyan">
                      Investment Calculator
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
