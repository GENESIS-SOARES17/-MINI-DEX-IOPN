import React, { useState } from 'react';
import { Search, X, Star, TrendingUp } from 'lucide-react';
import { Token } from '../types';
import { TOKENS } from '../data/tokens';

interface TokenSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (token: Token) => void;
  selectedToken?: Token | null;
  otherToken?: Token | null;
}

export function TokenSelector({ isOpen, onClose, onSelect, selectedToken, otherToken }: TokenSelectorProps) {
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<string[]>(['ETH', 'USDC', 'WBTC']);

  if (!isOpen) return null;

  const filteredTokens = TOKENS.filter(token => {
    const matchesSearch = token.symbol.toLowerCase().includes(search.toLowerCase()) ||
                         token.name.toLowerCase().includes(search.toLowerCase());
    const notSelected = token.address !== otherToken?.address;
    return matchesSearch && notSelected;
  });

  const favoriteTokens = TOKENS.filter(t => favorites.includes(t.symbol));

  const toggleFavorite = (symbol: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md glass-strong rounded-2xl overflow-hidden fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-lg font-semibold">Select Token</h3>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search by name or paste address"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-surface rounded-xl border border-border text-white placeholder-text-secondary focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* Favorite tokens */}
        <div className="px-4 pb-3">
          <div className="flex flex-wrap gap-2">
            {favoriteTokens.map(token => (
              <button
                key={token.symbol}
                onClick={() => {
                  onSelect(token);
                  onClose();
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
                  selectedToken?.symbol === token.symbol
                    ? 'border-primary bg-primary/20 text-primary'
                    : 'border-border hover:border-primary/50 hover:bg-white/5'
                }`}
              >
                <img src={token.logo} alt={token.symbol} className="w-5 h-5 rounded-full" />
                <span className="text-sm font-medium">{token.symbol}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Token list */}
        <div className="max-h-80 overflow-y-auto">
          {filteredTokens.map(token => (
            <button
              key={token.address}
              onClick={() => {
                onSelect(token);
                onClose();
              }}
              className={`w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors ${
                selectedToken?.address === token.address ? 'bg-primary/10' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <img 
                  src={token.logo} 
                  alt={token.symbol} 
                  className="w-10 h-10 rounded-full token-glow"
                />
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{token.symbol}</span>
                    {token.price && token.price > 100 && (
                      <TrendingUp className="w-3 h-3 text-success" />
                    )}
                  </div>
                  <span className="text-sm text-text-secondary">{token.name}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="font-medium">{token.balance || '0'}</div>
                  {token.price && (
                    <div className="text-sm text-text-secondary">
                      ${((parseFloat(token.balance?.replace(',', '') || '0')) * token.price).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </div>
                  )}
                </div>
                <button
                  onClick={(e) => toggleFavorite(token.symbol, e)}
                  className="p-1 rounded hover:bg-white/10 transition-colors"
                >
                  <Star 
                    className={`w-4 h-4 ${
                      favorites.includes(token.symbol) 
                        ? 'fill-warning text-warning' 
                        : 'text-text-secondary'
                    }`} 
                  />
                </button>
              </div>
            </button>
          ))}
        </div>

        {/* Manage tokens */}
        <div className="p-4 border-t border-border">
          <button className="w-full text-center text-sm text-primary hover:text-primary/80 transition-colors">
            Manage Token Lists
          </button>
        </div>
      </div>
    </div>
  );
}
