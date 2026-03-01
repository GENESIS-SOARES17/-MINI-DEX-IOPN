import React from 'react';
import { Wallet, ChevronDown, Settings, Activity, Zap } from 'lucide-react';
import { WalletState } from '../types';

interface HeaderProps {
  wallet: WalletState;
  isConnecting: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}

const NETWORKS = [
  { id: 1, name: 'Ethereum', icon: '⟠', color: '#627EEA' },
  { id: 137, name: 'Polygon', icon: '⬡', color: '#8247E5' },
  { id: 42161, name: 'Arbitrum', icon: '🔵', color: '#28A0F0' },
  { id: 10, name: 'Optimism', icon: '🔴', color: '#FF0420' }
];

export function Header({ wallet, isConnecting, onConnect, onDisconnect }: HeaderProps) {
  const [showNetworks, setShowNetworks] = React.useState(false);
  const currentNetwork = NETWORKS.find(n => n.id === wallet.chainId) || NETWORKS[0];

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="glass-strong border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  NexusSwap
                </h1>
                <p className="text-[10px] text-text-secondary -mt-1">Decentralized Exchange</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {['Swap', 'Pools', 'Farm', 'Bridge'].map((item, i) => (
                <button
                  key={item}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    i === 0 
                      ? 'bg-primary/20 text-primary' 
                      : 'text-text-secondary hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Network selector */}
              {wallet.isConnected && (
                <div className="relative">
                  <button
                    onClick={() => setShowNetworks(!showNetworks)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl glass hover:bg-white/10 transition-all"
                  >
                    <span className="text-lg">{currentNetwork.icon}</span>
                    <span className="hidden sm:block text-sm font-medium">{currentNetwork.name}</span>
                    <ChevronDown className="w-4 h-4 text-text-secondary" />
                  </button>
                  
                  {showNetworks && (
                    <div className="absolute top-full right-0 mt-2 w-48 glass-strong rounded-xl p-2 slide-in-right">
                      {NETWORKS.map(network => (
                        <button
                          key={network.id}
                          onClick={() => setShowNetworks(false)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                            network.id === wallet.chainId 
                              ? 'bg-primary/20 text-primary' 
                              : 'hover:bg-white/5'
                          }`}
                        >
                          <span className="text-lg">{network.icon}</span>
                          <span className="text-sm font-medium">{network.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Settings */}
              <button className="p-2 rounded-xl glass hover:bg-white/10 transition-all">
                <Settings className="w-5 h-5 text-text-secondary" />
              </button>

              {/* Wallet button */}
              {wallet.isConnected ? (
                <button
                  onClick={onDisconnect}
                  className="flex items-center gap-3 px-4 py-2 rounded-xl glass hover:bg-white/10 transition-all group"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                    <span className="text-sm font-medium">{wallet.balance} ETH</span>
                  </div>
                  <div className="h-4 w-px bg-border" />
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent" />
                    <span className="font-mono text-sm">{formatAddress(wallet.address!)}</span>
                  </div>
                </button>
              ) : (
                <button
                  onClick={onConnect}
                  disabled={isConnecting}
                  className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white disabled:opacity-50"
                >
                  {isConnecting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spinner" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <>
                      <Wallet className="w-4 h-4" />
                      <span>Connect Wallet</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
