import { useState, useCallback, useEffect } from 'react';
import { Token, SwapQuote } from '../types';

export function useSwap() {
  const [tokenIn, setTokenIn] = useState<Token | null>(null);
  const [tokenOut, setTokenOut] = useState<Token | null>(null);
  const [amountIn, setAmountIn] = useState('');
  const [amountOut, setAmountOut] = useState('');
  const [quote, setQuote] = useState<SwapQuote | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [slippage, setSlippage] = useState(0.5);

  const calculateQuote = useCallback(async () => {
    if (!tokenIn || !tokenOut || !amountIn || parseFloat(amountIn) === 0) {
      setQuote(null);
      setAmountOut('');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300));

    const inputAmount = parseFloat(amountIn);
    const rate = (tokenIn.price || 1) / (tokenOut.price || 1);
    const outputAmount = inputAmount * rate * 0.997; // 0.3% fee
    const priceImpact = inputAmount > 1000 ? (inputAmount / 10000) * 0.5 : 0.01;

    const newQuote: SwapQuote = {
      amountIn: amountIn,
      amountOut: outputAmount.toFixed(6),
      priceImpact,
      route: [tokenIn, tokenOut],
      fee: (inputAmount * 0.003).toFixed(4),
      minimumReceived: (outputAmount * (1 - slippage / 100)).toFixed(6)
    };

    setQuote(newQuote);
    setAmountOut(outputAmount.toFixed(6));
    setIsLoading(false);
  }, [tokenIn, tokenOut, amountIn, slippage]);

  useEffect(() => {
    const debounce = setTimeout(calculateQuote, 300);
    return () => clearTimeout(debounce);
  }, [calculateQuote]);

  const switchTokens = useCallback(() => {
    const tempToken = tokenIn;
    const tempAmount = amountIn;
    setTokenIn(tokenOut);
    setTokenOut(tempToken);
    setAmountIn(amountOut);
    setAmountOut(tempAmount);
  }, [tokenIn, tokenOut, amountIn, amountOut]);

  const executeSwap = useCallback(async () => {
    if (!quote) return null;

    setIsLoading(true);
    
    // Simulate transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    
    return {
      hash: `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2)}`,
      status: 'confirmed' as const
    };
  }, [quote]);

  return {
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
  };
}
