import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Target,
  TrendingUp,
  Shield,
  HeartPulse,
  Leaf,
  Globe,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatCard, MetricCard } from '@/components/ui/StatCard';
import { PageHeader, SectionHeader } from '@/components/ui/SectionHeader';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { Button } from '@/components/ui/button';

const keyMetrics = [
  { value: '30-50%', label: 'PM2.5 Reduction', icon: <Target className="w-6 h-6" /> },
  { value: '8.3:1', label: 'Health ROI', icon: <HeartPulse className="w-6 h-6" /> },
  { value: '15,000+', label: 'Lives Saved Annually', icon: <Shield className="w-6 h-6" /> },
  { value: '100%', label: 'Solar-Electric', icon: <Leaf className="w-6 h-6" /> },
];

const failedInterventions = [
  { name: 'Smog Towers', issue: 'Limited to 1km radius, ground-level only', cost: 'USD 2M per tower' },
  { name: 'Water Sprinklers', issue: 'Temporary, creates secondary pollution', cost: 'Ongoing operational costs' },
  { name: 'Odd-Even Policy', issue: 'Addresses only 4% of total emissions', cost: 'Economic disruption' },
  { name: 'Stubble Burning Bans', issue: 'Enforcement challenges, not Delhi-specific', cost: 'Agricultural impact' },
];

const sdgAlignments = [
  { number: 3, title: 'Good Health & Well-being', description: 'Reducing premature mortality from air pollution' },
  { number: 11, title: 'Sustainable Cities', description: 'Making urban areas inclusive, safe, resilient' },
  { number: 13, title: 'Climate Action', description: 'Taking urgent action on climate change impacts' },
];

import summaryBg from '@/assets/summary_bg.png';

export default function ExecutiveSummary() {
  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground backgroundImage={summaryBg} />
      <Navbar />

      <PageHeader
        badge="Executive Summary"
        title="The Aero-Purge Solution"
        subtitle="Addressing the altitude gap in atmospheric intervention for Delhi NCR's air quality crisis"
      />

      {/* The Crisis */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="The Crisis"
            title="Delhi's Air Quality Emergency"
            subtitle="Air pollution kills 1.67 million Indians annually, with Delhi being the most polluted capital city globally"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center mt-12">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard value="400+" label="Peak AQI" sublabel="Winter months" variant="danger" icon={AlertTriangle} />
              <StatCard value="1.67M" label="Annual Deaths" sublabel="India (2019)" variant="danger" icon={HeartPulse} />
              <StatCard value="USD 4.4B" label="Health Damages" sublabel="Delhi annually" variant="warning" icon={TrendingUp} />
              <StatCard value="60-75%" label="PM2.5 Mass" sublabel="In inversion layer" variant="primary" icon={Target} />
            </div>

            {/* Failed interventions */}
            <div className="space-y-4">
              <h3 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                Why Current Solutions Fail
              </h3>
              {failedInterventions.map((item) => (
                <GlassCard key={item.name} padding="sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-foreground">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">{item.issue}</p>
                    </div>
                    <span className="text-xs text-destructive bg-destructive/10 px-2 py-1 rounded">
                      {item.cost}
                    </span>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Altitude Gap */}
      <section className="py-16 relative bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Scientific Basis"
            title="The Altitude Gap"
            subtitle="During pollution episodes, atmospheric temperature inversions trap 60-75% of PM2.5 mass at 400-900m altitude"
          />

          <div className="mt-12 max-w-4xl mx-auto">
            <GlassCard variant="neon" className="relative overflow-hidden">
              <div className="grid md:grid-cols-3 gap-8 relative z-10">
                {/* Ground Level */}
                <div className="text-center p-6 rounded-xl bg-muted/30">
                  <div className="text-3xl font-display font-bold text-destructive mb-2">25-30%</div>
                  <div className="text-sm font-medium mb-1">Ground Level</div>
                  <div className="text-xs text-muted-foreground">0-50m altitude</div>
                  <div className="mt-4 text-xs text-destructive/80">
                    Where current interventions operate
                  </div>
                </div>

                {/* Inversion Layer */}
                <div className="text-center p-6 rounded-xl bg-primary/20 border border-primary/30 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full font-medium">
                    TARGET ZONE
                  </div>
                  <div className="text-4xl font-display font-bold gradient-text mb-2">60-75%</div>
                  <div className="text-sm font-medium mb-1">Inversion Layer</div>
                  <div className="text-xs text-muted-foreground">400-900m altitude</div>
                  <div className="mt-4 text-xs text-primary">
                    Aero-Purge operational zone
                  </div>
                </div>

                {/* Upper Atmosphere */}
                <div className="text-center p-6 rounded-xl bg-muted/30">
                  <div className="text-3xl font-display font-bold text-neon-green mb-2">Clean</div>
                  <div className="text-sm font-medium mb-1">Upper Atmosphere</div>
                  <div className="text-xs text-muted-foreground">900m+ altitude</div>
                  <div className="mt-4 text-xs text-neon-green/80">
                    Processed air destination
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Performance Targets"
            title="Projected Impact"
            subtitle="Based on atmospheric modeling, engineering specifications, and health economics analysis"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {keyMetrics.map((metric, index) => (
              <MetricCard
                key={metric.label}
                value={metric.value}
                label={metric.label}
                icon={metric.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Alignment */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Strategic Alignment"
            title="Policy & Sustainability Goals"
            subtitle="Aero-Purge aligns with national and international frameworks for environmental action"
          />

          <div className="grid lg:grid-cols-2 gap-12 mt-12">
            {/* Government Alignment */}
            <GlassCard>
              <h3 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                National Policy Alignment
              </h3>
              <ul className="space-y-4">
                {[
                  { title: 'NCAP Targets', desc: '20-30% PM2.5 reduction by 2024' },
                  { title: 'Net Zero 2070', desc: 'India\'s commitment to carbon neutrality' },
                  { title: 'Clean Air Mission', desc: 'National program for pollution control' },
                  { title: 'Smart Cities', desc: 'Urban innovation and sustainability initiatives' },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium">{item.title}</span>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </GlassCard>

            {/* SDG Alignment */}
            <GlassCard>
              <h3 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-neon-green" />
                UN Sustainable Development Goals
              </h3>
              <div className="space-y-4">
                {sdgAlignments.map((sdg) => (
                  <div key={sdg.number} className="flex items-start gap-4 p-4 rounded-lg bg-muted/30">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <span className="font-display font-bold text-primary">{sdg.number}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">{sdg.title}</h4>
                      <p className="text-sm text-muted-foreground">{sdg.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              <Zap className="w-12 h-12 text-primary mx-auto mb-6" />
              <h2 className="font-display text-3xl font-bold mb-4">
                Ready to Explore the <span className="gradient-text">Full Solution?</span>
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Dive deeper into our technology, financial projections, and implementation roadmap.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/technology">
                  <Button size="lg" variant="outline" className="neon-border-cyan">
                    View Technology
                  </Button>
                </Link>
                <Link to="/investor/financial">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 glow-cyan">
                    Financial Model
                    <ArrowRight className="w-4 h-4 ml-2" />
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
