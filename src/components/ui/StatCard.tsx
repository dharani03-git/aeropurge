import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  value: string;
  label: string;
  sublabel?: string;
  icon?: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
  delay?: number;
}

export function StatCard({
  value,
  label,
  sublabel,
  icon: Icon,
  trend,
  trendValue,
  variant = 'default',
  className,
  delay = 0,
}: StatCardProps) {
  const variantStyles = {
    default: {
      iconBg: 'bg-muted',
      iconColor: 'text-foreground',
      valueBg: '',
    },
    primary: {
      iconBg: 'bg-primary/20',
      iconColor: 'text-primary',
      valueBg: 'gradient-text',
    },
    success: {
      iconBg: 'bg-neon-green/20',
      iconColor: 'text-neon-green',
      valueBg: 'text-neon-green',
    },
    warning: {
      iconBg: 'bg-neon-amber/20',
      iconColor: 'text-neon-amber',
      valueBg: 'text-neon-amber',
    },
    danger: {
      iconBg: 'bg-destructive/20',
      iconColor: 'text-destructive',
      valueBg: 'text-destructive',
    },
  };

  const styles = variantStyles[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        'glass-card p-6 group hover:border-primary/30 transition-all duration-300',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {Icon && (
            <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center mb-4', styles.iconBg)}>
              <Icon className={cn('w-5 h-5', styles.iconColor)} />
            </div>
          )}
          
          <div className={cn('font-display text-3xl lg:text-4xl font-bold mb-1', styles.valueBg)}>
            {value}
          </div>
          
          <div className="text-sm text-muted-foreground">{label}</div>
          
          {sublabel && (
            <div className="text-xs text-muted-foreground/70 mt-1">{sublabel}</div>
          )}
        </div>

        {trend && trendValue && (
          <div
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
              trend === 'up' && 'bg-neon-green/20 text-neon-green',
              trend === 'down' && 'bg-destructive/20 text-destructive',
              trend === 'neutral' && 'bg-muted text-muted-foreground'
            )}
          >
            {trend === 'up' && '↑'}
            {trend === 'down' && '↓'}
            {trendValue}
          </div>
        )}
      </div>
    </motion.div>
  );
}

interface MetricCardProps {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  className?: string;
}

export function MetricCard({ value, label, description, icon, className }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={cn(
        'relative overflow-hidden glass-card p-6 group',
        className
      )}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
      </div>

      <div className="relative z-10">
        {icon && (
          <div className="mb-4 text-primary/80">{icon}</div>
        )}
        
        <div className="font-display text-4xl font-bold gradient-text mb-2">
          {value}
        </div>
        
        <div className="text-sm font-medium text-foreground mb-1">{label}</div>
        
        {description && (
          <div className="text-xs text-muted-foreground">{description}</div>
        )}
      </div>
    </motion.div>
  );
}
