import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import TokenList from '../components/market/TokenList';
import TradePanel from '../components/market/TradePanel';
import type { MarketToken, PortfolioToken } from '../types/market';

const SecondaryMarketPage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [selectedTokenId, setSelectedTokenId] = useState<number | null>(null);
  const [amount, setAmount] = useState('');

  const availableTokens: MarketToken[] = [
    {
      id: 1,
      companyName: 'TechStart Inc.',
      symbol: 'TST',
      price: 5.25,
      change24h: 2.5,
      volume24h: 125000,
      liquidity: 500000,
      totalSupply: 1000000,
      holders: 125,
    },
    {
      id: 2,
      companyName: 'GreenEnergy Solutions',
      symbol: 'GES',
      price: 4.75,
      change24h: -1.2,
      volume24h: 89000,
      liquidity: 350000,
      totalSupply: 800000,
      holders: 98,
    },
    {
      id: 3,
      companyName: 'AI Dynamics',
      symbol: 'AID',
      price: 6.5,
      change24h: 5.8,
      volume24h: 210000,
      liquidity: 750000,
      totalSupply: 1200000,
      holders: 156,
    },
    {
      id: 4,
      companyName: 'FinTech Innovations',
      symbol: 'FTI',
      price: 7.2,
      change24h: 3.1,
      volume24h: 180000,
      liquidity: 600000,
      totalSupply: 900000,
      holders: 142,
    },
  ];

  const myTokens: PortfolioToken[] = [
    {
      id: 1,
      companyName: 'TechStart Inc.',
      symbol: 'TST',
      balance: 5000,
      currentPrice: 5.25,
      totalValue: 26250,
      avgPurchasePrice: 5.0,
      profit: 1250,
      profitPercentage: 5.0,
    },
    {
      id: 2,
      companyName: 'GreenEnergy Solutions',
      symbol: 'GES',
      balance: 2000,
      currentPrice: 4.75,
      totalValue: 9500,
      avgPurchasePrice: 5.0,
      profit: -500,
      profitPercentage: -5.0,
    },
  ];

  const selectedToken =
    activeTab === 'buy'
      ? availableTokens.find((t) => t.id === selectedTokenId) || null
      : myTokens.find((t) => t.id === selectedTokenId) || null;

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 py-5 relative">
          <div className="mb-6">
            <h2 className="font-bold mb-1 text-white text-2xl md:text-3xl">Вторичный рынок</h2>
            <p className="text-white/50 mb-0">Торгуйте токенами компаний на децентрализованной бирже</p>
          </div>

          <div className="flex gap-2 mb-6">
            {(['buy', 'sell'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedTokenId(null);
                  setAmount('');
                }}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === tab
                    ? 'bg-primary-gradient text-white shadow-lg'
                    : 'bg-white-opacity-05 text-white/70 hover:bg-white-opacity-10'
                }`}
              >
                {tab === 'buy' ? 'Купить токены' : 'Продать токены'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
              <h3 className="font-bold text-white text-xl mb-4">
                {activeTab === 'buy' ? 'Доступные токены' : 'Мои токены'}
              </h3>
              <TokenList
                tokens={activeTab === 'buy' ? availableTokens : myTokens}
                selectedTokenId={selectedTokenId}
                onSelect={setSelectedTokenId}
              />
            </div>

            <TradePanel
              activeTab={activeTab}
              selectedToken={selectedToken}
              amount={amount}
              onAmountChange={setAmount}
            />
          </div>
        </div>
      </div>
      <Footer />
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </div>
  );
};

export default SecondaryMarketPage;

