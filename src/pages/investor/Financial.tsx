import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  DollarSign,
  Calendar,
  Percent,
  ArrowRight,
  Calculator,
  PieChart,
  BarChart3,
  Leaf
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { PageHeader, SectionHeader } from '@/components/ui/SectionHeader';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

const financialHighlights = [
  { value: 'USD 172M', label: 'Total Investment', sublabel: '3-Phase Roadmap', icon: DollarSign },
  { value: '18.3%', label: 'Project IRR', sublabel: 'Internal Rate of Return', icon: Percent },
  { value: 'USD 340M', label: 'Project NPV', sublabel: 'Net Present Value', icon: TrendingUp },
  { value: '4.2 Years', label: 'Payback Period', sublabel: 'Break-even timeline', icon: Calendar },
];

const revenueStreams = [
  { name: 'Government Contracts', percentage: 45, description: 'NCAP, State Pollution Boards' },
  { name: 'Carbon Credits', percentage: 25, description: 'Voluntary & compliance markets' },
  { name: 'ESG/CSR Funding', percentage: 20, description: 'Corporate sustainability programs' },
  { name: 'Data Services', percentage: 10, description: 'Atmospheric analytics & forecasting' },
];

const phaseBreakdown = [
  { phase: 1, name: 'Proof of Concept', capex: 8.5, opex: 1.2, revenue: 2.0 },
  { phase: 2, name: 'Urban Scale', capex: 33.5, opex: 8.5, revenue: 28.0 },
  { phase: 3, name: 'Regional Scale', capex: 130.0, opex: 35.0, revenue: 180.0 },
];

import summaryBg from '@/assets/summary_bg.png';

export default function Financial() {
  const [investmentAmount, setInvestmentAmount] = useState([10]);
  const [investmentPhase, setInvestmentPhase] = useState(2);

  // Calculate projected returns based on investment
  const calculateReturns = () => {
    const amount = investmentAmount[0] * 1000000; // Convert to millions
    const irr = 0.183;
    const years = investmentPhase === 1 ? 5 : investmentPhase === 2 ? 7 : 10;

    const futureValue = amount * Math.pow(1 + irr, years);
    const totalReturn = futureValue - amount;
    const roi = ((futureValue / amount) - 1) * 100;

    return {
      futureValue: (futureValue / 1000000).toFixed(1),
      totalReturn: (totalReturn / 1000000).toFixed(1),
      roi: roi.toFixed(1),
    };
  };

  const returns = calculateReturns();

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground backgroundImage={summaryBg} />
      <Navbar />

      <PageHeader
        badge="Financial Model"
        title="Investment Opportunity"
        subtitle="USD 172M total investment across 3 phases with 18.3% IRR and USD 340M NPV"
      />

      {/* Key Financial Metrics */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {financialHighlights.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="text-center h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <metric.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="font-display text-3xl font-bold gradient-text mb-1">
                    {metric.value}
                  </div>
                  <div className="font-medium text-foreground">{metric.label}</div>
                  <div className="text-xs text-muted-foreground">{metric.sublabel}</div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Calculator */}
      <section className="py-16 relative bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Interactive"
            title="Investment Calculator"
            subtitle="Explore projected returns based on your investment amount and phase participation"
          />

          <div className="mt-12 max-w-4xl mx-auto">
            <GlassCard variant="neon" padding="lg">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Input Controls */}
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-medium mb-4">
                      Investment Amount: <span className="text-primary">USD {investmentAmount[0]}M</span>
                    </label>
                    <Slider
                      value={investmentAmount}
                      onValueChange={setInvestmentAmount}
                      min={1}
                      max={50}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>USD 1M</span>
                      <span>USD 50M</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-4">Entry Phase</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((phase) => (
                        <button
                          key={phase}
                          onClick={() => setInvestmentPhase(phase)}
                          className={cn(
                            'p-3 rounded-lg text-sm font-medium transition-all',
                            investmentPhase === phase
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                          )}
                        >
                          Phase {phase}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-muted/30 border border-border">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calculator className="w-4 h-4" />
                      <span>Based on 18.3% IRR projection</span>
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div className="space-y-6">
                  <div className="p-6 rounded-xl bg-primary/10 border border-primary/30">
                    <h3 className="text-sm text-muted-foreground mb-2">Projected Future Value</h3>
                    <div className="font-display text-4xl font-bold gradient-text">
                      USD {returns.futureValue}M
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-muted/30">
                      <h4 className="text-sm text-muted-foreground mb-1">Total Return</h4>
                      <div className="font-display text-2xl font-bold text-neon-green">
                        +USD {returns.totalReturn}M
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/30">
                      <h4 className="text-sm text-muted-foreground mb-1">ROI</h4>
                      <div className="font-display text-2xl font-bold text-neon-green">
                        +{returns.roi}%
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    * Projections are based on financial modeling and are not guaranteed.
                    Actual returns may vary based on market conditions and project performance.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Revenue Streams */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Revenue Model"
            title="Diversified Revenue Streams"
            subtitle="Multiple income sources ensuring financial sustainability and risk mitigation"
          />

          <div className="mt-12 grid lg:grid-cols-2 gap-12 items-center">
            {/* Chart placeholder */}
            <div className="relative">
              <GlassCard className="aspect-square max-w-md mx-auto flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="w-24 h-24 text-primary/50 mx-auto mb-4" />
                  <p className="text-muted-foreground">Revenue Distribution</p>
                </div>
              </GlassCard>
            </div>

            {/* Revenue breakdown */}
            <div className="space-y-4">
              {revenueStreams.map((stream, index) => (
                <motion.div
                  key={stream.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard padding="sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{stream.name}</span>
                      <span className="font-display font-bold text-primary">{stream.percentage}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden mb-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${stream.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">{stream.description}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Phase Breakdown */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Investment Phases"
            title="3-Phase Financial Roadmap"
            subtitle="Capital requirements and projected returns by implementation phase"
          />

          <div className="mt-12 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-display font-semibold">Phase</th>
                  <th className="text-right py-4 px-4 font-display font-semibold">CAPEX</th>
                  <th className="text-right py-4 px-4 font-display font-semibold">Annual OPEX</th>
                  <th className="text-right py-4 px-4 font-display font-semibold">Annual Revenue</th>
                  <th className="text-right py-4 px-4 font-display font-semibold">Net Margin</th>
                </tr>
              </thead>
              <tbody>
                {phaseBreakdown.map((phase) => (
                  <tr key={phase.phase} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-display font-bold text-primary">
                          {phase.phase}
                        </div>
                        <span className="font-medium">{phase.name}</span>
                      </div>
                    </td>
                    <td className="text-right py-4 px-4 font-mono">USD {phase.capex}M</td>
                    <td className="text-right py-4 px-4 font-mono">USD {phase.opex}M</td>
                    <td className="text-right py-4 px-4 font-mono text-primary">USD {phase.revenue}M</td>
                    <td className="text-right py-4 px-4">
                      <span className={cn(
                        'font-mono',
                        phase.revenue - phase.opex > 0 ? 'text-neon-green' : 'text-destructive'
                      )}>
                        {phase.revenue - phase.opex > 0 ? '+' : ''}USD {(phase.revenue - phase.opex).toFixed(1)}M
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-muted/30">
                  <td className="py-4 px-4 font-display font-semibold">Total</td>
                  <td className="text-right py-4 px-4 font-mono font-bold">USD 172M</td>
                  <td className="text-right py-4 px-4 font-mono font-bold">USD 44.7M/yr</td>
                  <td className="text-right py-4 px-4 font-mono font-bold text-primary">USD 210M/yr</td>
                  <td className="text-right py-4 px-4 font-mono font-bold text-neon-green">+USD 165.3M/yr</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>

      {/* Carbon Credits */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <GlassCard variant="gradient" className="p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-green/10 to-transparent" />
            <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Leaf className="w-8 h-8 text-neon-green" />
                  <h2 className="font-display text-2xl font-bold">Carbon Credit Monetization</h2>
                </div>
                <p className="text-muted-foreground mb-6">
                  Each airship removes an estimated 50,000 tons of particulate matter annually,
                  generating significant carbon credit revenue through both voluntary and compliance markets.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-neon-green/10">
                    <div className="font-display text-2xl font-bold text-neon-green">USD 2.5M</div>
                    <div className="text-sm text-muted-foreground">Annual carbon credits per airship</div>
                  </div>
                  <div className="p-4 rounded-lg bg-neon-green/10">
                    <div className="font-display text-2xl font-bold text-neon-green">USD 125M</div>
                    <div className="text-sm text-muted-foreground">Total fleet potential (50 airships)</div>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <BarChart3 className="w-32 h-32 text-neon-green/30 mx-auto" />
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/investor/documents">
              <Button size="lg" variant="outline" className="neon-border-cyan">
                View Full DPR
              </Button>
            </Link>
            <Link to="/investor/portal">
              <Button size="lg" className="bg-primary hover:bg-primary/90 glow-cyan">
                Access Investor Portal
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
