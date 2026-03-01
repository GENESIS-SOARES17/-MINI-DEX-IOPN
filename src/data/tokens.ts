import { Token, Pool } from '../types';

export const TOKENS: Token[] = [
  {
    symbol: 'ETH',
    name: 'Ethereum',
    address: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
    decimals: 18,
    logo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
    balance: '2.4521',
    price: 3245.67
  },
  {
    symbol: 'WETH',
    name: 'Wrapped Ethereum',
    address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    decimals: 18,
    logo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
    balance: '1.2000',
    price: 3245.67
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    decimals: 6,
    logo: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png',
    balance: '5,432.50',
    price: 1.00
  },
  {
    symbol: 'USDT',
    name: 'Tether USD',
    address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    decimals: 6,
    logo: 'https://cryptologos.cc/logos/tether-usdt-logo.png',
    balance: '2,150.00',
    price: 1.00
  },
  {
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    address: '0x6B175474E89094C44Da98b954EescdeCB5BE3830',
    decimals: 18,
    logo: 'https://cryptologos.cc/logos/multi-collateral-dai-dai-logo.png',
    balance: '1,000.00',
    price: 1.00
  },
  {
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
    decimals: 8,
    logo: 'https://cryptologos.cc/logos/wrapped-bitcoin-wbtc-logo.png',
    balance: '0.0542',
    price: 67234.89
  },
  {
    symbol: 'LINK',
    name: 'Chainlink',
    address: '0x514910771AF9Ca656af840dff83E8264EcF986CA',
    decimals: 18,
    logo: 'https://cryptologos.cc/logos/chainlink-link-logo.png',
    balance: '125.50',
    price: 14.23
  },
  {
    symbol: 'UNI',
    name: 'Uniswap',
    address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    decimals: 18,
    logo: 'https://cryptologos.cc/logos/uniswap-uni-logo.png',
    balance: '89.00',
    price: 7.45
  },
  {
    symbol: 'AAVE',
    name: 'Aave',
    address: '0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9',
    decimals: 18,
    logo: 'https://cryptologos.cc/logos/aave-aave-logo.png',
    balance: '12.75',
    price: 89.34
  },
  {
    symbol: 'CRV',
    name: 'Curve DAO',
    address: '0xD533a949740bb3306d119CC777fa900bA034cd52',
    decimals: 18,
    logo: 'https://cryptologos.cc/logos/curve-dao-token-crv-logo.png',
    balance: '500.00',
    price: 0.52
  }
];

export const POOLS: Pool[] = [
  {
    id: '1',
    token0: TOKENS[0],
    token1: TOKENS[2],
    reserve0: '15,234.56',
    reserve1: '49,432,567.89',
    totalLiquidity: '$98,765,432',
    apr: 12.45,
    volume24h: '$12,345,678',
    fees24h: '$37,037'
  },
  {
    id: '2',
    token0: TOKENS[5],
    token1: TOKENS[0],
    reserve0: '234.5678',
    reserve1: '4,567.89',
    totalLiquidity: '$29,876,543',
    apr: 8.32,
    volume24h: '$5,678,901',
    fees24h: '$17,037'
  },
  {
    id: '3',
    token0: TOKENS[2],
    token1: TOKENS[3],
    reserve0: '25,000,000',
    reserve1: '25,000,000',
    totalLiquidity: '$50,000,000',
    apr: 3.21,
    volume24h: '$45,678,901',
    fees24h: '$137,037'
  },
  {
    id: '4',
    token0: TOKENS[6],
    token1: TOKENS[0],
    reserve0: '456,789.12',
    reserve1: '2,345.67',
    totalLiquidity: '$15,234,567',
    apr: 18.76,
    volume24h: '$2,345,678',
    fees24h: '$7,037'
  },
  {
    id: '5',
    token0: TOKENS[7],
    token1: TOKENS[0],
    reserve0: '789,012.34',
    reserve1: '1,234.56',
    totalLiquidity: '$8,765,432',
    apr: 24.89,
    volume24h: '$1,234,567',
    fees24h: '$3,704'
  }
];
