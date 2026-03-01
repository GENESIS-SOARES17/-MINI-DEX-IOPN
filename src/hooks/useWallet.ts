import { useState, useCallback } from 'react';
import { WalletState } from '../types';

const MOCK_ADDRESSES = [
  '0x742d35Cc6634C0532925a3b844Bc9e7595f8fE21',
  '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
  '0xdD2FD4581271e230360230F9337D5c0430Bf44C0'
];

export function useWallet() {
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    chainId: null,
    isConnected: false,
    balance: '0'
  });
  const [isConnecting, setIsConnecting] = useState(false);

  const connect = useCallback(async () => {
    setIsConnecting(true);
    
    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const randomAddress = MOCK_ADDRESSES[Math.floor(Math.random() * MOCK_ADDRESSES.length)];
    
    setWallet({
      address: randomAddress,
      chainId: 1,
      isConnected: true,
      balance: '2.4521'
    });
    
    setIsConnecting(false);
  }, []);

  const disconnect = useCallback(() => {
    setWallet({
      address: null,
      chainId: null,
      isConnected: false,
      balance: '0'
    });
  }, []);

  const switchNetwork = useCallback(async (chainId: number) => {
    // Simulate network switch
    await new Promise(resolve => setTimeout(resolve, 500));
    setWallet(prev => ({ ...prev, chainId }));
  }, []);

  return {
    wallet,
    isConnecting,
    connect,
    disconnect,
    switchNetwork
  };
}
