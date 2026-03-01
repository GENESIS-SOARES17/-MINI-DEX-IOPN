import React, { useEffect } from 'react';
import { Background } from './components/Background';
import { Header } from './components/Header';
import { SwapCard } from './components/SwapCard';
import { StatsBar } from './components/StatsBar';
import { PoolsSection } from './components/PoolsSection';
import { RecentTransactions } from './components/RecentTransactions';
import { useWallet } from './hooks/useWallet';
import { useSwap } from './hooks/useSwap';
import { TOKENS } from './data/tokens';

function App() {
  const { wallet, isConnecting, connect, disconnect } = useWallet();
  const {
    tokenIn,
    tokenOut,
    amountIn,
    amountOut,
    quote,
    isLoading,
    slippage,
    setTokenIn,
    setTokenOut,
    setAmountIn,
    setSlippage,
    switchTokens,
    executeSwap
  } = useSwap();

  // Set default tokens
  useEffect(() => {
    if (!tokenIn) setTokenIn(TOKENS[0]); // ETH
    if (!tokenOut) setTokenOut(TOKENS[2]); // USDC
  }, []);

  return (
    <div className="min-h-screen relative">
      <Background />
      
      <Header 
        wallet={wallet}
        isConnecting={isConnecting}
        onConnect={connect}
        onDisconnect={disconnect}
      />

      <main className="relative z-10 pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero section */}
          <div className="text-center mb-12 fade-in">
            <h1 className="text-4xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Trade Instantly
              </span>
            </h1>
            <p className="text-lg text-text-secondary max-w-xl mx-auto">
              Swap tokens with the best rates across multiple liquidity sources. 
              Zero slippage, maximum efficiency.
            </p>
          </div>

          {/* Stats */}
          <StatsBar />

          {/* Swap interface */}
          <SwapCard
            tokenIn={tokenIn}
            tokenOut={tokenOut}
            amountIn={amountIn}
            amountOut={amountOut}
            quote={quote}
            isLoading={isLoading}
            slippage={slippage}
            isConnected={wallet.isConnected}
            onTokenInSelect={setTokenIn}
            onTokenOutSelect={setTokenOut}
            onAmountInChange={setAmountIn}
            onSlippageChange={setSlippage}
            onSwitch={switchTokens}
            onSwap={executeSwap}
            onConnect={connect}
          />

          {/* Recent transactions */}
          {wallet.isConnected && <RecentTransactions />}

          {/* Pools section */}
          <PoolsSection />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-text-secondary text-sm">
            <span>© 2025 NexusSwap</span>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">Docs</a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">GitHub</a>
            <span>•</span>
            <a href="#" className="hover:text-primary transition-colors">Discord</a>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-text-secondary">All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
