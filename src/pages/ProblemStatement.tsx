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
    AlertTriangle,
    TrendingDown,
    Layers,
    CloudFog,
    Scale,
    XCircle,
    ThermometerSnowflake
} from 'lucide-react';

import problemBg from '@/assets/problem_inversion_bg.png';

const ProblemStatement = () => {
    return (
        <div className="min-h-screen bg-background">
            <AnimatedBackground backgroundImage={problemBg} />
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20 mb-8"
                        >
                            <AlertTriangle className="w-4 h-4 text-destructive" />
                            <span className="text-sm text-destructive font-medium uppercase tracking-wider">Critical Infrastructure Gap</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
                        >
                            The <span className="text-destructive">Altitude Gap</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed"
                        >
                            Why traditional ground-based interventions fail to address the 120-day winter crisis in Delhi.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* The Crisis Section */}
            <section className="py-20 relative">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="font-display text-4xl font-bold">The 120-Day Siege</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                For four months every year, Delhi transforms into a gas chamber. This is not a fluctuating inconvenience; it is a stable, persistent geological and meteorological trap. As surface temperatures drop, the air cools and becomes denser, refusing to rise. The "Planetary Boundary Layer" collapses from 2km down to a mere 400m-900m ceiling.
                            </p>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Inside this compressed atmospheric box, emissions from 30 million people, vehicles, and industries accumulate with no escape route. The result is a toxic soup that defies conventional cleaning methods.
                            </p>
                        </div>
                        <div className="relative">
                            <div className="aspect-square rounded-3xl glass-panel p-8 relative overflow-hidden bg-gradient-to-br from-destructive/5 to-transparent border border-destructive/10">
                                <ThermometerSnowflake className="w-32 h-32 text-destructive/20 absolute top-10 right-10" />
                                <div className="relative z-10 h-full flex flex-col justify-end">
                                    <div className="text-6xl font-bold text-destructive mb-2">400+</div>
                                    <div className="text-xl text-muted-foreground mb-8">Average AQI during episodes</div>
                                    <div className="h-px bg-border mb-8" />
                                    <div className="text-6xl font-bold text-destructive mb-2">1.67M</div>
                                    <div className="text-xl text-muted-foreground">Premature deaths in India (2019)</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Core Failure Section */}
            <section className="py-20 bg-secondary/5">
                <div className="container mx-auto px-6">
                    <SectionHeader
                        badge="The Failure Analysis"
                        title="Why Ground Solutions Fail"
                        subtitle="The fundamental disconnect between intervention capability and pollution distribution."
                    />

                    <div className="grid md:grid-cols-3 gap-8 mt-16">
                        <GlassCard className="p-8">
                            <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
                                <TrendingDown className="w-8 h-8 text-destructive" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">The Smog Tower Fallacy</h3>
                            <p className="text-muted-foreground">
                                Connaught Place smog towers stand ~24m tall. They are effectively vacuum cleaners in a stadium. They treat less than 0.1% of the relevant air column, completely missing the massive reservoir of pollutants hovering at 500m.
                            </p>
                        </GlassCard>

                        <GlassCard className="p-8">
                            <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
                                <XCircle className="w-8 h-8 text-destructive" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">Odd-Even Limitations</h3>
                            <p className="text-muted-foreground">
                                Reducing surface emissions by 50% via traffic rationing implies a linear reduction in pollution. In reality, the <i>accumulated</i> mass in the inversion layer remains untouched. You cannot drain a flooded basement by turning off a single tap.
                            </p>
                        </GlassCard>

                        <GlassCard className="p-8">
                            <div className="w-14 h-14 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
                                <CloudFog className="w-8 h-8 text-destructive" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">Sprinklers & Guns</h3>
                            <p className="text-muted-foreground">
                                Anti-smog guns have a range of 50-100m. They are localized dust suppression tools, utterly incapable of scrubbing PM2.5 from the regional airshed. They tackle the symptom (dust), not the disease (particulate suspension).
                            </p>
                        </GlassCard>
                    </div>
                </div>
            </section>

            {/* The Altitude Gap - Visual Data */}
            <section className="py-20 relative">
                <div className="container mx-auto px-6">
                    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-1 lg:p-12 border border-primary/20">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl lg:text-4xl font-bold mb-6">The Scientific Blindspot</h2>
                                <h3 className="text-xl text-primary font-semibold mb-6">60-75% of PM2.5 mass is trapped between 400m and 900m.</h3>
                                <p className="text-lg text-muted-foreground mb-8">
                                    Data from atmospheric soundings confirms a persistent density stratification. The "Inversion Layer" acts as a lid. Our current infrastructure attempts to clean the floor while the ceiling is collapsing with toxic dust.
                                </p>
                                <Link to="/scientific-basis">
                                    <Button className="group">
                                        Explore the Scientific Basis
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                            </div>
                            <div className="glass-panel p-6 rounded-2xl relative">
                                {/* Visual Representation of Altitude Gap */}
                                <div className="h-[400px] w-full relative flex flex-col justify-end border-l-2 border-dashed border-primary/30 ml-8">
                                    {/* Markers */}
                                    <div className="absolute left-[-45px] top-10 text-xs text-muted-foreground flex items-center">
                                        1000m <div className="w-3 h-px bg-primary/30 ml-2"></div>
                                    </div>
                                    <div className="absolute left-[-45px] top-[150px] text-xs text-primary font-bold flex items-center">
                                        600m <div className="w-3 h-px bg-primary ml-2"></div>
                                    </div>
                                    <div className="absolute left-[-45px] bottom-0 text-xs text-muted-foreground flex items-center">
                                        0m <div className="w-3 h-px bg-primary/30 ml-2"></div>
                                    </div>

                                    {/* Layers */}
                                    <div className="absolute top-[100px] bottom-[150px] left-0 right-0 bg-primary/20 rounded-r-lg border-y border-primary/30 flex items-center justify-center backdrop-blur-sm">
                                        <div className="text-center">
                                            <span className="text-primary font-bold text-lg">Inversion Layer</span>
                                            <p className="text-xs text-primary/80">Mass Accumulation Zone</p>
                                        </div>
                                    </div>

                                    <div className="absolute bottom-0 w-20 h-4 bg-destructive/30 left-10 rounded-t"></div>
                                    <div className="absolute bottom-5 left-32 text-xs text-destructive rotate-90 origin-left">Smog Towers (~24m)</div>
                                </div>
                                <div className="text-center mt-4 text-sm text-muted-foreground font-mono">
                                    Scale Comparison: Intervention Height vs. Pollution Depth
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Thesis Conclusion */}
            <section className="py-20 container mx-auto px-6 mb-20">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8">
                        <Scale className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="font-display text-3xl md:text-5xl font-bold mb-8">The Scale-Altitude-Persistence Gap</h2>
                    <p className="text-xl text-muted-foreground leading-relaxed mb-12">
                        Aero-Purge is not just a bigger filter. It is a new class of public infrastructure designed to solve the trilemma of Delhi's pollution:
                        <br /><br />
                        <span className="text-primary font-semibold">Scale:</span> Covering thousands of square kilometers.<br />
                        <span className="text-primary font-semibold">Altitude:</span> Operating at the source of the trap (500m+).<br />
                        <span className="text-primary font-semibold">Persistence:</span> Remaining airborne for weeks to combat the 120-day siege.
                    </p>
                    <Link to="/technology">
                        <Button size="lg" className="h-12 px-8 text-lg">
                            View the Solution
                        </Button>
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ProblemStatement;
