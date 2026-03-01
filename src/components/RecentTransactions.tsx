import React from 'react';
import { ArrowRightLeft, Clock, ExternalLink, CheckCircle, Loader2 } from 'lucide-react';
import { Transaction } from '../types';

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    hash: '0x1234...5678',
    type: 'swap',
    status: 'confirmed',
    timestamp: Date.now() - 120000,
    details: {
      tokenIn: { symbol: 'ETH', name: 'Ethereum', address: '0x...', decimals: 18, logo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png' },
      tokenOut: { symbol: 'USDC', name: 'USD Coin', address: '0x...', decimals: 6, logo: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png' },
      amountIn: '1.5',
      amountOut: '4,868.50'
    }
  },
  {
    hash: '0xabcd...efgh',
    type: 'swap',
    status: 'pending',
    timestamp: Date.now() - 30000,
    details: {
      tokenIn: { symbol: 'USDC', name: 'USD Coin', address: '0x...', decimals: 6, logo: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png' },
      tokenOut: { symbol: 'WBTC', name: 'Wrapped Bitcoin', address: '0x...', decimals: 8, logo: 'https://cryptologos.cc/logos/wrapped-bitcoin-wbtc-logo.png' },
      amountIn: '10,000',
      amountOut: '0.1487'
    }
  },
  {
    hash: '0x9876...5432',
    type: 'addLiquidity',
    status: 'confirmed',
    timestamp: Date.now() - 3600000,
    details: {
      tokenIn: { symbol: 'ETH', name: 'Ethereum', address: '0x...', decimals: 18, logo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png' },
      tokenOut: { symbol: 'USDC', name: 'USD Coin', address: '0x...', decimals: 6, logo: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png' },
      amountIn: '2.0',
      amountOut: '6,491.34'
    }
  }
];

export function RecentTransactions() {
  const formatTime = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  };

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text-secondary">Recent Transactions</h3>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-2">
        {MOCK_TRANSACTIONS.map((tx, index) => (
          <div 
            key={tx.hash}
            className="glass rounded-xl p-3 flex items-center justify-between hover:bg-white/5 transition-colors slide-in-right"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${
                tx.status === 'pending' ? 'bg-warning/20' : 'bg-success/20'
              }`}>
                {tx.status === 'pending' ? (
                  <Loader2 className="w-4 h-4 text-warning spinner" />
                ) : (
                  <CheckCircle className="w-4 h-4 text-success" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">
                    {tx.type === 'swap' ? 'Swap' : 'Add Liquidity'}
                  </span>
                  <div className="flex items-center gap-1">
                    <img src={tx.details.tokenIn?.logo} alt="" className="w-4 h-4 rounded-full" />
                    <ArrowRightLeft className="w-3 h-3 text-text-secondary" />
                    <img src={tx.details.tokenOut?.logo} alt="" className="w-4 h-4 rounded-full" />
                  </div>
                </div>
                <div className="text-xs text-text-secondary">
                  {tx.details.amountIn} {tx.details.tokenIn?.symbol} → {tx.details.amountOut} {tx.details.tokenOut?.symbol}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-right">
                <div className="flex items-center gap-1 text-xs text-text-secondary">
                  <Clock className="w-3 h-3" />
                  {formatTime(tx.timestamp)}
                </div>
              </div>
              <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                <ExternalLink className="w-3 h-3 text-text-secondary" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
