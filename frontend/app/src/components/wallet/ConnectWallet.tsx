// src/components/wallet/ConnectWallet.tsx
import { ConnectButton } from '@rainbow-me/rainbowkit';

const ConnectWallet: React.FC = () => {
  return (
    <ConnectButton 
      showBalance={false}
      accountStatus="avatar"
    />
  );
};

export default ConnectWallet;