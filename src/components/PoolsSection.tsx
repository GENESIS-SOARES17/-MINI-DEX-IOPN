import React from 'react';
import { TrendingUp, Droplets, Percent, ArrowUpRight } from 'lucide-react';
import { POOLS } from '../data/tokens';

export function PoolsSection() {
  return (
    <div className="w-full max-w-4xl mx-auto mt-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Top Pools</h2>
          <p className="text-text-secondary">Earn fees by providing liquidity</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-xl hover:bg-primary/30 transition-all">
          <Droplets className="w-4 h-4" />
          <span className="font-medium">Add Liquidity</span>
        </button>
      </div>

      <div className="glass-strong rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-6 gap-4 p-4 border-b border-border text-sm text-text-secondary font-medium">
          <div className="col-span-2">Pool</div>
          <div className="text-right">TVL</div>
          <div className="text-right">APR</div>
          <div className="text-right">Volume 24h</div>
          <div className="text-right">Action</div>
        </div>

        {/* Rows */}
        {POOLS.map((pool, index) => (
          <div 
            key={pool.id}
            className="grid grid-cols-6 gap-4 p-4 items-center hover:bg-white/5 transition-colors border-b border-border/50 last:border-0"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="col-span-2 flex items-center gap-3">
              <div className="flex -space-x-2">
                <img 
                  src={pool.token0.logo} 
                  alt={pool.token0.symbol} 
                  className="w-8 h-8 rounded-full border-2 border-background"
                />
                <img 
                  src={pool.token1.logo} 
                  alt={pool.token1.symbol} 
                  className="w-8 h-8 rounded-full border-2 border-background"
                />
              </div>
              <div>
                <div className="font-semibold">{pool.token0.symbol}/{pool.token1.symbol}</div>
                <div className="text-xs text-text-secondary">0.3% fee</div>
              </div>
            </div>
            <div className="text-right font-medium">{pool.totalLiquidity}</div>
            <div className="text-right">
              <span className={`flex items-center justify-end gap-1 font-semibold ${
                pool.apr > 15 ? 'text-success' : pool.apr > 8 ? 'text-warning' : 'text-text-secondary'
              }`}>
                <Percent className="w-3 h-3" />
                {pool.apr.toFixed(2)}%
              </span>
            </div>
            <div className="text-right">
              <div className="font-medium">{pool.volume24h}</div>
              <div className="text-xs text-success flex items-center justify-end gap-1">
                <TrendingUp className="w-3 h-3" />
                +12.5%
              </div>
            </div>
            <div className="text-right">
              <button className="px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-all text-sm font-medium flex items-center gap-1 ml-auto">
                Add
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
