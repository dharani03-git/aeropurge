import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Wind,
  Sun,
  Zap,
  Cpu,
  Settings,
  ArrowRight,
  ChevronRight,
  Maximize2,
  RotateCcw
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { PageHeader, SectionHeader } from '@/components/ui/SectionHeader';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const airshipSpecs = {
  dimensions: {
    length: '95m',
    diameter: '28m',
    envelope: '120,000 m³',
    payload: '15,000 kg',
  },
  propulsion: {
    type: '4× Vectored Electric Ducted Fans',
    power: '800 kW total output',
    source: '100% Solar-Electric',
    speed: '40-60 km/h cruise',
  },
  filtration: {
    capacity: '2,000,000 m³/hour',
    efficiency: '95%+ particle removal',
    stages: '3-stage system',
    technology: 'Cyclonic + HEPA + ESP',
  },
  solar: {
    area: '8,000 m²',
    output: '800 kW peak',
    storage: 'Advanced battery bank',
    endurance: '24-hour operation',
  },
};

const filtrationStages = [
  {
    stage: 1,
    name: 'Cyclonic Separators',
    description: 'Large particle removal through centrifugal force',
    efficiency: '70%',
    particles: 'PM10, coarse dust',
    color: 'neon-amber',
  },
  {
    stage: 2,
    name: 'HEPA Filters',
    description: 'High-efficiency particulate air filtration',
    efficiency: '99.97%',
    particles: 'PM2.5, fine particles',
    color: 'primary',
  },
  {
    stage: 3,
    name: 'Electrostatic Precipitators',
    description: 'Charged particle capture for ultrafine matter',
    efficiency: '99%',
    particles: 'PM1, ultrafine particles',
    color: 'secondary',
  },
];

const aiFeatures = [
  {
    title: '4D Atmospheric Intelligence',
    description: 'Real-time 3D spatial mapping plus temporal prediction of pollution dynamics',
    icon: Cpu,
  },
  {
    title: 'GAT-Powered Detection',
    description: 'Graph Attention Networks for inversion boundary identification and tracking',
    icon: Zap,
  },
  {
    title: 'Fleet Coordination',
    description: 'Autonomous swarm behavior for optimal coverage and efficiency',
    icon: Settings,
  },
  {
    title: 'Predictive Positioning',
    description: 'Weather-informed deployment for maximum pollution interception',
    icon: Wind,
  },
];

import techBg from '@/assets/tech_bg.png';

export default function Technology() {
  const [activeSpec, setActiveSpec] = useState<keyof typeof airshipSpecs>('dimensions');

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground backgroundImage={techBg} />
      <Navbar />

      <PageHeader
        badge="Technical Innovation"
        title="AP-1 Vayu Vaahan"
        subtitle="A revolutionary solar-electric airship designed for altitude-targeted atmospheric intervention"
      />

      {/* 3D Model Viewer Placeholder */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-video rounded-2xl glass-panel overflow-hidden border border-primary/20 relative"
            >
              {/* Placeholder for 3D viewer */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center relative">
                    <Wind className="w-20 h-20 text-primary" />
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-primary/50"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                  <h3 className="font-display text-2xl font-bold gradient-text mb-2">
                    AP-1 "Vayu Vaahan"
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    95m Length • 28m Diameter • 120,000 m³ Envelope
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button size="sm" variant="outline" className="neon-border-cyan">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Rotate View
                    </Button>
                    <Button size="sm" variant="outline" className="neon-border-cyan">
                      <Maximize2 className="w-4 h-4 mr-2" />
                      Full Screen
                    </Button>
                  </div>
                </div>
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Specifications"
            title="Technical Specifications"
            subtitle="Detailed engineering parameters for the AP-1 atmospheric intervention platform"
          />

          <div className="mt-12 grid lg:grid-cols-4 gap-4">
            {/* Spec tabs */}
            {(Object.keys(airshipSpecs) as Array<keyof typeof airshipSpecs>).map((key) => (
              <button
                key={key}
                onClick={() => setActiveSpec(key)}
                className={cn(
                  'p-4 rounded-xl text-left transition-all',
                  activeSpec === key
                    ? 'glass-card border-primary/30 bg-primary/10'
                    : 'glass-card hover:border-primary/20'
                )}
              >
                <div className="flex items-center gap-3">
                  {key === 'dimensions' && <Maximize2 className="w-5 h-5 text-primary" />}
                  {key === 'propulsion' && <Zap className="w-5 h-5 text-primary" />}
                  {key === 'filtration' && <Wind className="w-5 h-5 text-primary" />}
                  {key === 'solar' && <Sun className="w-5 h-5 text-primary" />}
                  <span className="font-medium capitalize">{key}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Spec details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpec}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-8"
            >
              <GlassCard variant="neon" className="p-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {Object.entries(airshipSpecs[activeSpec]).map(([key, value]) => (
                    <div key={key} className="text-center p-4 rounded-lg bg-muted/30">
                      <div className="text-2xl font-display font-bold gradient-text mb-2">
                        {value}
                      </div>
                      <div className="text-sm text-muted-foreground capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3-Stage Filtration */}
      <section className="py-16 relative bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Filtration Technology"
            title="3-Stage Purification System"
            subtitle="Progressive particle removal achieving 95%+ overall efficiency across all particle sizes"
          />

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {filtrationStages.map((stage, index) => (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="h-full relative overflow-hidden">
                  {/* Stage number */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-display font-bold text-primary">{stage.stage}</span>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-display text-xl font-semibold pr-12">{stage.name}</h3>
                    <p className="text-muted-foreground text-sm">{stage.description}</p>

                    <div className="pt-4 border-t border-border">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">Efficiency</span>
                        <span className="font-semibold text-primary">{stage.efficiency}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Target Particles</span>
                        <span className="text-sm">{stage.particles}</span>
                      </div>
                    </div>
                  </div>

                  {/* Progress arrow */}
                  {index < filtrationStages.length - 1 && (
                    <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                      <ChevronRight className="w-6 h-6 text-primary" />
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Total throughput */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl glass-card">
              <Wind className="w-8 h-8 text-primary" />
              <div className="text-left">
                <div className="text-2xl font-display font-bold gradient-text">2,000,000 m³/hour</div>
                <div className="text-sm text-muted-foreground">Total Air Processing Capacity per Airship</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Intelligence */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <SectionHeader
            badge="Artificial Intelligence"
            title="4D Atmospheric Intelligence"
            subtitle="Advanced AI systems for real-time pollution tracking, prediction, and fleet coordination"
          />

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {aiFeatures.map((feature, index) => (
              <GlassCard key={feature.title} hover>
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-xl mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6 text-center">
          <Link to="/aqi-dashboard">
            <Button size="lg" className="bg-primary hover:bg-primary/90 glow-cyan">
              View Live AQI Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
