import React, { useState } from 'react';
import { ArrowDownUp, Settings, Info, ChevronDown, Loader2, CheckCircle, AlertTriangle, Zap } from 'lucide-react';
import { Token, SwapQuote } from '../types';
import { TokenSelector } from './TokenSelector';

interface SwapCardProps {
  tokenIn: Token | null;
  tokenOut: Token | null;
  amountIn: string;
  amountOut: string;
  quote: SwapQuote | null;
  isLoading: boolean;
  slippage: number;
  isConnected: boolean;
  onTokenInSelect: (token: Token) => void;
  onTokenOutSelect: (token: Token) => void;
  onAmountInChange: (amount: string) => void;
  onSlippageChange: (slippage: number) => void;
  onSwitch: () => void;
  onSwap: () => Promise<any>;
  onConnect: () => void;
}

export function SwapCard({
  tokenIn,
  tokenOut,
  amountIn,
  amountOut,
  quote,
  isLoading,
  slippage,
  isConnected,
  onTokenInSelect,
  onTokenOutSelect,
  onAmountInChange,
  onSlippageChange,
  onSwitch,
  onSwap,
  onConnect
}: SwapCardProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [showTokenSelector, setShowTokenSelector] = useState<'in' | 'out' | null>(null);
  const [isSwapping, setIsSwapping] = useState(false);
  const [swapSuccess, setSwapSuccess] = useState(false);

  const handleSwap = async () => {
    setIsSwapping(true);
    try {
      await onSwap();
      setSwapSuccess(true);
      setTimeout(() => setSwapSuccess(false), 3000);
    } catch (error) {
      console.error('Swap failed:', error);
    }
    setIsSwapping(false);
  };

  const priceImpactColor = quote?.priceImpact 
    ? quote.priceImpact < 1 ? 'text-success' 
    : quote.priceImpact < 3 ? 'text-warning' 
    : 'text-error'
    : 'text-text-secondary';

  return (
    <>
      <div className="w-full max-w-md mx-auto">
        {/* Card */}
        <div className="glass-strong rounded-3xl p-1 holo-border card-hover">
          <div className="bg-background/50 rounded-[22px] p-5">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Swap</h2>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`p-2 rounded-xl transition-all ${
                  showSettings ? 'bg-primary/20 text-primary' : 'hover:bg-white/10 text-text-secondary'
                }`}
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>

            {/* Settings panel */}
            {showSettings && (
              <div className="mb-4 p-4 bg-surface rounded-xl slide-in-right">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-text-secondary">Slippage Tolerance</span>
                  <div className="flex items-center gap-2">
                    {[0.1, 0.5, 1.0].map(value => (
                      <button
                        key={value}
                        onClick={() => onSlippageChange(value)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                          slippage === value 
                            ? 'bg-primary text-white' 
                            : 'bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        {value}%
                      </button>
                    ))}
                    <div className="relative">
                      <input
                        type="number"
                        value={slippage}
                        onChange={(e) => onSlippageChange(parseFloat(e.target.value) || 0.5)}
                        className="w-16 px-2 py-1 bg-white/5 rounded-lg text-sm text-right"
                        step="0.1"
                        min="0.1"
                        max="50"
                      />
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-text-secondary text-sm">%</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Transaction Deadline</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      defaultValue={30}
                      className="w-16 px-2 py-1 bg-white/5 rounded-lg text-sm text-right"
                    />
                    <span className="text-sm text-text-secondary">minutes</span>
                  </div>
                </div>
              </div>
            )}

            {/* Input token */}
            <div className="bg-surface rounded-2xl p-4 mb-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary">You pay</span>
                {tokenIn && (
                  <span className="text-sm text-text-secondary">
                    Balance: <span className="text-white">{tokenIn.balance}</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={amountIn}
                  onChange={(e) => onAmountInChange(e.target.value)}
                  placeholder="0.0"
                  className="flex-1 bg-transparent text-3xl font-semibold outline-none placeholder-text-secondary"
                />
                <button
                  onClick={() => setShowTokenSelector('in')}
                  className="flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
                >
                  {tokenIn ? (
                    <>
                      <img src={tokenIn.logo} alt={tokenIn.symbol} className="w-6 h-6 rounded-full" />
                      <span className="font-semibold">{tokenIn.symbol}</span>
                    </>
                  ) : (
                    <span className="font-semibold">Select</span>
                  )}
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              {tokenIn && amountIn && (
                <div className="mt-2 text-sm text-text-secondary">
                  ≈ ${((parseFloat(amountIn) || 0) * (tokenIn.price || 0)).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </div>
              )}
              {tokenIn && (
                <div className="flex gap-2 mt-3">
                  {[25, 50, 75, 100].map(percent => (
                    <button
                      key={percent}
                      onClick={() => {
                        const balance = parseFloat(tokenIn.balance?.replace(',', '') || '0');
                        onAmountInChange((balance * percent / 100).toString());
                      }}
                      className="px-2 py-1 text-xs bg-white/5 hover:bg-primary/20 hover:text-primary rounded-lg transition-all"
                    >
                      {percent === 100 ? 'MAX' : `${percent}%`}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Switch button */}
            <div className="relative h-0 flex items-center justify-center z-10">
              <button
                onClick={onSwitch}
                className="absolute p-3 bg-surface border-4 border-background rounded-xl hover:bg-primary/20 hover:border-primary/50 transition-all swap-bounce group"
              >
                <ArrowDownUp className="w-5 h-5 text-text-secondary group-hover:text-primary transition-colors" />
              </button>
            </div>

            {/* Output token */}
            <div className="bg-surface rounded-2xl p-4 mt-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-secondary">You receive</span>
                {tokenOut && (
                  <span className="text-sm text-text-secondary">
                    Balance: <span className="text-white">{tokenOut.balance}</span>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  {isLoading ? (
                    <div className="h-9 w-32 shimmer rounded-lg" />
                  ) : (
                    <input
                      type="text"
                      value={amountOut}
                      readOnly
                      placeholder="0.0"
                      className="w-full bg-transparent text-3xl font-semibold outline-none placeholder-text-secondary"
                    />
                  )}
                </div>
                <button
                  onClick={() => setShowTokenSelector('out')}
                  className="flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
                >
                  {tokenOut ? (
                    <>
                      <img src={tokenOut.logo} alt={tokenOut.symbol} className="w-6 h-6 rounded-full" />
                      <span className="font-semibold">{tokenOut.symbol}</span>
                    </>
                  ) : (
                    <span className="font-semibold">Select</span>
                  )}
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              {tokenOut && amountOut && (
                <div className="mt-2 text-sm text-text-secondary">
                  ≈ ${((parseFloat(amountOut) || 0) * (tokenOut.price || 0)).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </div>
              )}
            </div>

            {/* Quote details */}
            {quote && tokenIn && tokenOut && (
              <div className="mt-4 p-4 bg-surface/50 rounded-xl space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Rate</span>
                  <span>
                    1 {tokenIn.symbol} = {(parseFloat(quote.amountOut) / parseFloat(quote.amountIn)).toFixed(6)} {tokenOut.symbol}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-text-secondary">
                    <span>Price Impact</span>
                    <Info className="w-3 h-3" />
                  </div>
                  <span className={priceImpactColor}>
                    {quote.priceImpact < 0.01 ? '<0.01' : quote.priceImpact.toFixed(2)}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Minimum received</span>
                  <span>{quote.minimumReceived} {tokenOut.symbol}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Network Fee</span>
                  <span className="flex items-center gap-1">
                    <Zap className="w-3 h-3 text-warning" />
                    ~$2.45
                  </span>
                </div>
              </div>
            )}

            {/* Swap button */}
            <button
              onClick={isConnected ? handleSwap : onConnect}
              disabled={isConnected && (!tokenIn || !tokenOut || !amountIn || isSwapping)}
              className={`w-full mt-4 py-4 rounded-2xl font-bold text-lg transition-all ${
                swapSuccess
                  ? 'bg-success text-white'
                  : isConnected && tokenIn && tokenOut && amountIn
                    ? 'btn-primary text-white'
                    : 'bg-surface text-text-secondary'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {swapSuccess ? (
                <span className="flex items-center justify-center gap-2 success-pop">
                  <CheckCircle className="w-5 h-5" />
                  Swap Successful!
                </span>
              ) : isSwapping ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-5 h-5 spinner" />
                  Swapping...
                </span>
              ) : !isConnected ? (
                'Connect Wallet'
              ) : !tokenIn || !tokenOut ? (
                'Select Tokens'
              ) : !amountIn ? (
                'Enter Amount'
              ) : quote && quote.priceImpact > 5 ? (
                <span className="flex items-center justify-center gap-2 text-error">
                  <AlertTriangle className="w-5 h-5" />
                  High Price Impact
                </span>
              ) : (
                'Swap'
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Token selector modal */}
      <TokenSelector
        isOpen={showTokenSelector !== null}
        onClose={() => setShowTokenSelector(null)}
        onSelect={showTokenSelector === 'in' ? onTokenInSelect : onTokenOutSelect}
        selectedToken={showTokenSelector === 'in' ? tokenIn : tokenOut}
        otherToken={showTokenSelector === 'in' ? tokenOut : tokenIn}
      />
    </>
  );
}
