import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { GlassCard } from '@/components/ui/GlassCard';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Thermometer,
    Wind,
    MoveUp,
    BarChart3,
    Cpu,
    Layers
} from 'lucide-react';

import scienceBg from '@/assets/science_bg.png';

const ScientificBasis = () => {
    return (
        <div className="min-h-screen bg-background">
            <AnimatedBackground backgroundImage={scienceBg} />
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
                        >
                            <Cpu className="w-4 h-4 text-primary" />
                            <span className="text-sm text-primary font-medium uppercase tracking-wider">Atmospheric Physics</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
                        >
                            Scientific <span className="gradient-text">Basis</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed"
                        >
                            We don't just filter air. We restructure the atmospheric column by targeting the source of stagnation.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* The Inversion Phenomenon */}
            <section className="py-20 relative">
                <div className="container mx-auto px-6">
                    <SectionHeader
                        badge="The Phenomenon"
                        title="Temperature Inversion"
                        subtitle="The mechanism that turns a city into a gas chamber."
                    />

                    <div className="grid lg:grid-cols-2 gap-12 mt-16 items-center">
                        <div className="relative aspect-video rounded-2xl overflow-hidden glass-panel border border-white/10 p-1">
                            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-orange-900/20" />
                            <div className="relative h-full flex flex-col justify-between p-6">
                                {/* Visual Diagram - Pure CSS/Divs */}
                                <div className="flex-1 flex flex-col relative">
                                    <div className="flex-1 bg-blue-500/5 border-b border-blue-500/20 flex items-center justify-center text-blue-200/50 text-sm">
                                        Cooler Air (Normal)
                                    </div>
                                    <div className="h-1/3 bg-orange-500/10 border-y border-orange-500/30 flex items-center justify-center text-orange-200 font-bold relative group">
                                        <span className="z-10 bg-black/50 px-2 py-1 rounded">Warm Inversion Layer (The Lid)</span>
                                        <div className="absolute inset-0 bg-orange-500/5 group-hover:bg-orange-500/10 transition-colors" />
                                    </div>
                                    <div className="flex-1 bg-gray-500/20 flex items-end justify-center pb-4 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                        <div className="z-10 text-gray-300 text-sm">Pollutant Accumulation Zone (Cool Air)</div>
                                        {/* Particles */}
                                        {[...Array(20)].map((_, i) => (
                                            <div key={i} className="absolute bottom-0 w-1 h-1 bg-gray-400 rounded-full animate-bounce" style={{
                                                left: `${Math.random() * 100}%`,
                                                animationDuration: `${2 + Math.random() * 3}s`,
                                                animationDelay: `${Math.random()}s`
                                            }} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold">Understanding the "Lid"</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Normally, air temperature decreases with altitude, allowing warm surface air to rise and disperse pollutants. During winter, this process reverses. A layer of warm air sits <i>atop</i> a layer of cold surface air, creating a stable "lid" that traps pollutants.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
                                    <div className="flex items-center gap-2 mb-2 text-primary font-semibold">
                                        <Thermometer className="w-5 h-5" />
                                        <span>Inversion Base</span>
                                    </div>
                                    <div className="text-2xl font-bold">400m</div>
                                    <div className="text-xs text-muted-foreground">Typical Winter Height</div>
                                </div>
                                <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
                                    <div className="flex items-center gap-2 mb-2 text-primary font-semibold">
                                        <Layers className="w-5 h-5" />
                                        <span>Layer Depth</span>
                                    </div>
                                    <div className="text-2xl font-bold">500m</div>
                                    <div className="text-xs text-muted-foreground">Vertical Thickness</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Thermodynamics of Aero-Purge */}
            <section className="py-20 bg-secondary/5">
                <div className="container mx-auto px-6">
                    <SectionHeader
                        badge="Our Methodology"
                        title="The Thermodynamics of Intervention"
                        subtitle="How removing mass destabilizes the trap."
                    />

                    <div className="grid md:grid-cols-3 gap-8 mt-16">
                        <GlassCard className="p-8">
                            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-6 text-primary">
                                <Wind className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold mb-3">Mechanical Filtration</h3>
                            <p className="text-sm text-muted-foreground">
                                Direct removal of particulate matter reduces the optical density of the layer, allowing more solar radiation to penetrate to the surface.
                            </p>
                        </GlassCard>

                        <GlassCard className="p-8">
                            <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center mb-6 text-orange-500">
                                <MoveUp className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold mb-3">Thermal Destabilization</h3>
                            <p className="text-sm text-muted-foreground">
                                By cleaning the air, we alter the albedo and thermal absorption properties of the layer. This can weaken the temperature gradient that holds the inversion in place.
                            </p>
                        </GlassCard>

                        <GlassCard className="p-8">
                            <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-6 text-blue-500">
                                <BarChart3 className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold mb-3">The "Chimney Effect"</h3>
                            <p className="text-sm text-muted-foreground">
                                Creating vertical corridors of clean air can induce localized convection currents, helping to punch holes in the inversion lid and vent pollutants naturally.
                            </p>
                        </GlassCard>
                    </div>
                </div>
            </section>

            {/* Comparative Analysis */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="glass-panel rounded-3xl p-8 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="py-4 px-6 text-sm uppercase tracking-wider text-muted-foreground font-medium">Metric</th>
                                        <th className="py-4 px-6 text-sm uppercase tracking-wider text-muted-foreground font-medium">Ground Smog Towers</th>
                                        <th className="py-4 px-6 text-sm uppercase tracking-wider text-primary font-bold bg-primary/5">Aero-Purge Fleet</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    <tr>
                                        <td className="py-4 px-6 font-medium">Operational Altitude</td>
                                        <td className="py-4 px-6 text-muted-foreground">0 - 30m</td>
                                        <td className="py-4 px-6 text-primary font-semibold bg-primary/5">400 - 900m</td>
                                    </tr>
                                    <tr>
                                        <td className="py-4 px-6 font-medium">Target Mass Profile</td>
                                        <td className="py-4 px-6 text-muted-foreground">Settled Dust (Ground)</td>
                                        <td className="py-4 px-6 text-primary font-semibold bg-primary/5">Suspended PM2.5 (Inversion)</td>
                                    </tr>
                                    <tr>
                                        <td className="py-4 px-6 font-medium">Area of Effect</td>
                                        <td className="py-4 px-6 text-muted-foreground">~1 km radius (Optimistic)</td>
                                        <td className="py-4 px-6 text-primary font-semibold bg-primary/5">Regional Airshed</td>
                                    </tr>
                                    <tr>
                                        <td className="py-4 px-6 font-medium">Energy Source</td>
                                        <td className="py-4 px-6 text-muted-foreground">Grid Power (Coal/Mix)</td>
                                        <td className="py-4 px-6 text-success font-semibold bg-primary/5">100% Solar Electric</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ScientificBasis;
