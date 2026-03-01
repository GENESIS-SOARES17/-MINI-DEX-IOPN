import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, Repeat, DollarSign } from 'lucide-react';

interface Stat {
  label: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  positive: boolean;
}

export function StatsBar() {
  const [stats, setStats] = useState<Stat[]>([
    { label: 'Total Value Locked', value: '$2.45B', change: '+5.2%', icon: <DollarSign className="w-4 h-4" />, positive: true },
    { label: '24h Volume', value: '$847M', change: '+12.8%', icon: <TrendingUp className="w-4 h-4" />, positive: true },
    { label: 'Total Trades', value: '1.2M', change: '+8.4%', icon: <Repeat className="w-4 h-4" />, positive: true },
    { label: 'Active Users', value: '45.2K', change: '+3.1%', icon: <Users className="w-4 h-4" />, positive: true }
  ]);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => prev.map(stat => ({
        ...stat,
        change: `${Math.random() > 0.3 ? '+' : '-'}${(Math.random() * 10).toFixed(1)}%`,
        positive: Math.random() > 0.3
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div 
            key={stat.label}
            className="glass rounded-xl p-4 card-hover"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-2 text-text-secondary mb-2">
              <div className="p-1.5 bg-primary/20 rounded-lg text-primary">
                {stat.icon}
              </div>
              <span className="text-xs font-medium">{stat.label}</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-xl font-bold count-up">{stat.value}</span>
              <span className={`text-xs font-medium ${stat.positive ? 'text-success' : 'text-error'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
