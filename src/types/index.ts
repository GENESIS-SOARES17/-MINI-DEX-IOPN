export interface Token {
  symbol: string;
  name: string;
  address: string;
  decimals: number;
  logo: string;
  balance?: string;
  price?: number;
}

export interface Pool {
  id: string;
  token0: Token;
  token1: Token;
  reserve0: string;
  reserve1: string;
  totalLiquidity: string;
  apr: number;
  volume24h: string;
  fees24h: string;
}

export interface SwapQuote {
  amountIn: string;
  amountOut: string;
  priceImpact: number;
  route: Token[];
  fee: string;
  minimumReceived: string;
}

export interface Transaction {
  hash: string;
  type: 'swap' | 'addLiquidity' | 'removeLiquidity' | 'approve';
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: number;
  details: {
    tokenIn?: Token;
    tokenOut?: Token;
    amountIn?: string;
    amountOut?: string;
  };
}

export interface WalletState {
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
  balance: string;
}
