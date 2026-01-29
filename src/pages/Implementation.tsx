import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Users,
  Target,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Clock,
  Flag
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { PageHeader, SectionHeader } from '@/components/ui/SectionHeader';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const phases = [
  {
    id: 1,
    name: 'Proof of Concept',
    duration: '18 months',
    budget: 'USD 8.5M',
    airships: 1,
    coverage: 'South Delhi Corridor',
    areas: ['Connaught Place to India Gate'],
    metrics: {
      lives: '250+',
      pm25: '10-15%',
      coverage: '25 km²',
    },
    milestones: [
      'Single airship manufacturing',
      'Ground station setup',
      'Initial flight testing',
      '6-month operational validation',
    ],
    status: 'upcoming',
  },
  {
    id: 2,
    name: 'Urban Scale',
    duration: '24 months',
    budget: 'USD 42M',
    airships: 10,
    coverage: 'Delhi NCR',
    areas: ['Central Delhi', 'South Delhi', 'East Delhi', 'Noida', 'Gurugram'],
    metrics: {
      lives: '2,500+',
      pm25: '30-35%',
      coverage: '250 km²',
    },
    milestones: [
      'Fleet expansion to 10 airships',
      'Multi-zone coverage',
      'AI fleet coordination',
      'Full operational deployment',
    ],
    status: 'upcoming',
  },
  {
    id: 3,
    name: 'Regional Scale',
    duration: '36 months',
    budget: 'USD 172M Total',
    airships: 50,
    coverage: 'Indo-Gangetic Plain',
    areas: ['Delhi NCR', 'Uttar Pradesh', 'Punjab', 'Haryana', 'Bihar', 'Rajasthan'],
    metrics: {
      lives: '15,000+',
      pm25: '40-50%',
      coverage: '2,500 km²',
    },
    milestones: [
      '50-airship fleet',
      'Regional manufacturing hub',
      'International replication model',
      'Carbon credit monetization',
    ],
    status: 'upcoming',
  },
];

const impactMetrics = [
  { value: '15,000+', label: 'Premature Deaths Avoided', sublabel: 'Annually at Phase 3' },
  { value: '12-18%', label: 'Hospital Admissions Reduced', sublabel: 'Respiratory conditions' },
  { value: 'USD 14M', label: 'Annual Health Savings', sublabel: 'Per airship' },
  { value: '2.5M', label: 'Tons PM2.5 Captured', sublabel: 'Over project lifetime' },
];

export default function Implementation() {
  const [selectedPhase, setSelectedPhase] = useState(phases[0]);

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Navbar />

      <PageHeader
        badge="Implementation"
        title="Deployment Roadmap"
        subtitle="3-phase rollout from South Delhi proof-of-concept to Indo-Gangetic Plain regional coverage"
      />

      {/* Phase Timeline */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Phased Approach"
            title="Implementation Phases"
            subtitle="Systematic scale-up from single airship validation to 50-airship regional fleet"
          />

          {/* Phase selector */}
          <div className="mt-12 grid md:grid-cols-3 gap-4">
            {phases.map((phase, index) => (
              <button
                key={phase.id}
                onClick={() => setSelectedPhase(phase)}
                className={cn(
                  'p-6 rounded-xl text-left transition-all relative',
                  selectedPhase.id === phase.id
                    ? 'glass-card border-primary/30 bg-primary/10'
                    : 'glass-card hover:border-primary/20'
                )}
              >
                {/* Phase indicator */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center font-display font-bold',
                    selectedPhase.id === phase.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  )}>
                    {phase.id}
                  </div>
                  <div>
                    <div className="font-display font-semibold">{phase.name}</div>
                    <div className="text-xs text-muted-foreground">{phase.duration}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Budget</div>
                    <div className="font-semibold">{phase.budget}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Airships</div>
                    <div className="font-semibold">{phase.airships}</div>
                  </div>
                </div>

                {/* Connector line */}
                {index < phases.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2">
                    <ChevronRight className="w-4 h-4 text-primary" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Phase details */}
          <motion.div
            key={selectedPhase.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <GlassCard variant="neon" className="p-8">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Left: Coverage & Areas */}
                <div>
                  <h3 className="font-display text-2xl font-bold mb-6 flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-primary" />
                    {selectedPhase.coverage}
                  </h3>
                  
                  <div className="space-y-3 mb-8">
                    {selectedPhase.areas.map((area) => (
                      <div
                        key={area}
                        className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
                      >
                        <Flag className="w-4 h-4 text-primary" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 rounded-lg bg-primary/10">
                      <div className="font-display text-2xl font-bold text-primary">
                        {selectedPhase.metrics.lives}
                      </div>
                      <div className="text-xs text-muted-foreground">Lives Saved</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-primary/10">
                      <div className="font-display text-2xl font-bold gradient-text">
                        {selectedPhase.metrics.pm25}
                      </div>
                      <div className="text-xs text-muted-foreground">PM2.5 Reduction</div>
                    </div>
                    <div className="text-center p-4 rounded-lg bg-primary/10">
                      <div className="font-display text-2xl font-bold text-primary">
                        {selectedPhase.metrics.coverage}
                      </div>
                      <div className="text-xs text-muted-foreground">Coverage Area</div>
                    </div>
                  </div>
                </div>

                {/* Right: Milestones */}
                <div>
                  <h3 className="font-display text-xl font-semibold mb-6 flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    Key Milestones
                  </h3>
                  
                  <div className="space-y-4">
                    {selectedPhase.milestones.map((milestone, index) => (
                      <div key={milestone} className="flex items-start gap-3">
                        <div className="mt-0.5">
                          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1 p-3 rounded-lg bg-muted/30">
                          <span className="text-sm">{milestone}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                    <Clock className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Timeline: {selectedPhase.duration}</div>
                      <div className="text-sm text-muted-foreground">Investment: {selectedPhase.budget}</div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-16 relative bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Health Impact"
            title="Projected Impact at Full Scale"
            subtitle="Quantified benefits of the 50-airship Indo-Gangetic Plain deployment"
          />

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="text-center h-full">
                  <div className="font-display text-4xl font-bold gradient-text mb-2">
                    {metric.value}
                  </div>
                  <div className="font-medium text-foreground mb-1">{metric.label}</div>
                  <div className="text-xs text-muted-foreground">{metric.sublabel}</div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stakeholders */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Stakeholders"
            title="Implementation Partners"
            subtitle="Key government bodies and institutional stakeholders for project execution"
          />

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Ministry of Environment', role: 'Primary oversight & policy' },
              { name: 'CPCB', role: 'Air quality monitoring integration' },
              { name: 'Delhi Government', role: 'Local implementation' },
              { name: 'DGCA', role: 'Airspace authorization' },
              { name: 'ISRO', role: 'Satellite data integration' },
              { name: 'IITs', role: 'Technical validation & research' },
            ].map((stakeholder) => (
              <GlassCard key={stakeholder.name} hover padding="sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">{stakeholder.name}</div>
                    <div className="text-sm text-muted-foreground">{stakeholder.role}</div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
            <div className="relative z-10">
              <Target className="w-12 h-12 text-primary mx-auto mb-6" />
              <h2 className="font-display text-3xl font-bold mb-4">
                Ready to Invest in the <span className="gradient-text">Future?</span>
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Access detailed financial projections, investment calculator, and secure documentation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/investor/financial">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 glow-cyan">
                    View Financial Model
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link to="/investor/portal">
                  <Button size="lg" variant="outline" className="neon-border-cyan">
                    Access Investor Portal
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
