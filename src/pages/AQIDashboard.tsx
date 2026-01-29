import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Wind,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  MapPin,
  Clock,
  RefreshCw,
  Thermometer,
  Droplets,
  ArrowRight,
  Activity
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { PageHeader, SectionHeader } from '@/components/ui/SectionHeader';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Simulated AQI data for Delhi NCR stations
const stations = [
  { id: 'anand-vihar', name: 'Anand Vihar', aqi: 387, pm25: 312, trend: 'up' },
  { id: 'ito', name: 'ITO', aqi: 342, pm25: 278, trend: 'down' },
  { id: 'dwarka', name: 'Dwarka', aqi: 298, pm25: 234, trend: 'stable' },
  { id: 'rohini', name: 'Rohini', aqi: 356, pm25: 289, trend: 'up' },
  { id: 'punjabi-bagh', name: 'Punjabi Bagh', aqi: 378, pm25: 305, trend: 'up' },
  { id: 'noida', name: 'Noida', aqi: 312, pm25: 251, trend: 'down' },
  { id: 'gurugram', name: 'Gurugram', aqi: 289, pm25: 227, trend: 'stable' },
  { id: 'faridabad', name: 'Faridabad', aqi: 334, pm25: 268, trend: 'up' },
];

const getAqiCategory = (aqi: number) => {
  if (aqi <= 50) return { label: 'Good', color: 'text-neon-green', bg: 'bg-neon-green/20' };
  if (aqi <= 100) return { label: 'Satisfactory', color: 'text-neon-green', bg: 'bg-neon-green/20' };
  if (aqi <= 200) return { label: 'Moderate', color: 'text-neon-amber', bg: 'bg-neon-amber/20' };
  if (aqi <= 300) return { label: 'Poor', color: 'text-orange-500', bg: 'bg-orange-500/20' };
  if (aqi <= 400) return { label: 'Very Poor', color: 'text-destructive', bg: 'bg-destructive/20' };
  return { label: 'Severe', color: 'text-purple-500', bg: 'bg-purple-500/20' };
};

export default function AQIDashboard() {
  const [selectedStation, setSelectedStation] = useState(stations[0]);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [simulationMode, setSimulationMode] = useState<'current' | 'projected'>('current');

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsRefreshing(false);
    }, 1000);
  };

  // Calculate average AQI
  const avgAqi = Math.round(stations.reduce((sum, s) => sum + s.aqi, 0) / stations.length);
  const avgCategory = getAqiCategory(avgAqi);

  // Projected values with Aero-Purge (30-50% reduction)
  const projectedAqi = Math.round(selectedStation.aqi * 0.6);
  const projectedPm25 = Math.round(selectedStation.pm25 * 0.6);
  const projectedCategory = getAqiCategory(projectedAqi);

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground />
      <Navbar />

      <PageHeader
        badge="Live Data"
        title="Delhi NCR Air Quality"
        subtitle="Real-time PM2.5 monitoring and Aero-Purge impact projections"
      />

      {/* Controls */}
      <section className="py-8 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                Last updated: {lastUpdated.toLocaleTimeString()}
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="neon-border-cyan"
              >
                <RefreshCw className={cn('w-4 h-4 mr-2', isRefreshing && 'animate-spin')} />
                Refresh
              </Button>
            </div>

            {/* Simulation toggle */}
            <div className="flex items-center gap-2 p-1 rounded-lg bg-muted/50">
              <button
                onClick={() => setSimulationMode('current')}
                className={cn(
                  'px-4 py-2 rounded-md text-sm font-medium transition-all',
                  simulationMode === 'current'
                    ? 'bg-destructive text-destructive-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Current State
              </button>
              <button
                onClick={() => setSimulationMode('projected')}
                className={cn(
                  'px-4 py-2 rounded-md text-sm font-medium transition-all',
                  simulationMode === 'projected'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                With Aero-Purge
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dashboard */}
      <section className="pb-16 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Station List */}
            <div className="lg:col-span-1 space-y-4">
              <h3 className="font-display text-lg font-semibold mb-4">Monitoring Stations</h3>
              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
                {stations.map((station) => {
                  const category = getAqiCategory(
                    simulationMode === 'projected' ? Math.round(station.aqi * 0.6) : station.aqi
                  );
                  const displayAqi = simulationMode === 'projected' ? Math.round(station.aqi * 0.6) : station.aqi;
                  
                  return (
                    <button
                      key={station.id}
                      onClick={() => setSelectedStation(station)}
                      className={cn(
                        'w-full p-4 rounded-xl text-left transition-all',
                        selectedStation.id === station.id
                          ? 'glass-card border-primary/30'
                          : 'glass-card hover:border-primary/20'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="font-medium">{station.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={cn('font-display font-bold', category.color)}>
                            {displayAqi}
                          </span>
                          {station.trend === 'up' && <TrendingUp className="w-4 h-4 text-destructive" />}
                          {station.trend === 'down' && <TrendingDown className="w-4 h-4 text-neon-green" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Display */}
            <div className="lg:col-span-2 space-y-6">
              {/* Current Station */}
              <GlassCard variant="neon" className="relative overflow-hidden">
                {simulationMode === 'projected' && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                    Aero-Purge Active
                  </div>
                )}
                
                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h2 className="font-display text-2xl font-bold">{selectedStation.name}</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* AQI */}
                  <div className="text-center">
                    <div className="text-7xl font-display font-bold mb-2">
                      <span className={simulationMode === 'projected' ? projectedCategory.color : getAqiCategory(selectedStation.aqi).color}>
                        {simulationMode === 'projected' ? projectedAqi : selectedStation.aqi}
                      </span>
                    </div>
                    <div className={cn(
                      'inline-flex items-center gap-2 px-4 py-1 rounded-full text-sm font-medium',
                      simulationMode === 'projected' ? projectedCategory.bg : getAqiCategory(selectedStation.aqi).bg,
                      simulationMode === 'projected' ? projectedCategory.color : getAqiCategory(selectedStation.aqi).color
                    )}>
                      <Activity className="w-4 h-4" />
                      {simulationMode === 'projected' ? projectedCategory.label : getAqiCategory(selectedStation.aqi).label}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Air Quality Index</p>
                  </div>

                  {/* PM2.5 */}
                  <div className="text-center">
                    <div className="text-7xl font-display font-bold mb-2 gradient-text">
                      {simulationMode === 'projected' ? projectedPm25 : selectedStation.pm25}
                    </div>
                    <div className="text-sm text-muted-foreground">µg/m³</div>
                    <p className="text-sm text-muted-foreground mt-2">PM2.5 Concentration</p>
                  </div>
                </div>

                {/* Reduction indicator */}
                {simulationMode === 'projected' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 p-4 rounded-xl bg-primary/10 border border-primary/30"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Wind className="w-6 h-6 text-primary" />
                        <span className="font-medium">Aero-Purge Impact</span>
                      </div>
                      <div className="text-right">
                        <div className="font-display text-2xl font-bold text-primary">-40%</div>
                        <div className="text-xs text-muted-foreground">PM2.5 Reduction</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </GlassCard>

              {/* Additional metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <GlassCard padding="sm" className="text-center">
                  <Thermometer className="w-5 h-5 text-neon-amber mx-auto mb-2" />
                  <div className="font-display text-xl font-bold">24°C</div>
                  <div className="text-xs text-muted-foreground">Temperature</div>
                </GlassCard>
                <GlassCard padding="sm" className="text-center">
                  <Droplets className="w-5 h-5 text-primary mx-auto mb-2" />
                  <div className="font-display text-xl font-bold">45%</div>
                  <div className="text-xs text-muted-foreground">Humidity</div>
                </GlassCard>
                <GlassCard padding="sm" className="text-center">
                  <Wind className="w-5 h-5 text-muted-foreground mx-auto mb-2" />
                  <div className="font-display text-xl font-bold">8 km/h</div>
                  <div className="text-xs text-muted-foreground">Wind Speed</div>
                </GlassCard>
                <GlassCard padding="sm" className="text-center">
                  <AlertTriangle className="w-5 h-5 text-destructive mx-auto mb-2" />
                  <div className="font-display text-xl font-bold">650m</div>
                  <div className="text-xs text-muted-foreground">Inversion Height</div>
                </GlassCard>
              </div>

              {/* NCR Average */}
              <GlassCard>
                <h3 className="font-display text-lg font-semibold mb-4">Delhi NCR Average</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <div className={cn('text-4xl font-display font-bold', avgCategory.color)}>
                      {simulationMode === 'projected' ? Math.round(avgAqi * 0.6) : avgAqi}
                    </div>
                    <div className="text-sm text-muted-foreground">Average AQI across {stations.length} stations</div>
                  </div>
                  <div className={cn('px-4 py-2 rounded-lg', avgCategory.bg)}>
                    <span className={avgCategory.color}>{avgCategory.label}</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground mb-6">
            Data simulated for demonstration. Production system will integrate with CPCB CAAQMS API.
          </p>
          <Link to="/implementation">
            <Button size="lg" className="bg-primary hover:bg-primary/90 glow-cyan">
              View Implementation Roadmap
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
