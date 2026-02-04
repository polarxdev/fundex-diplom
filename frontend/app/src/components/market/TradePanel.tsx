import type { MarketToken, PortfolioToken } from '../../types/market';

interface TradePanelProps {
  activeTab: 'buy' | 'sell';
  selectedToken: MarketToken | PortfolioToken | null;
  amount: string;
  onAmountChange: (value: string) => void;
}

const TradePanel: React.FC<TradePanelProps> = ({
  activeTab,
  selectedToken,
  amount,
  onAmountChange,
}) => {
  const price =
    activeTab === 'buy'
      ? (selectedToken as MarketToken | null)?.price
      : (selectedToken as PortfolioToken | null)?.currentPrice;

  const total = amount && price ? (parseFloat(amount) * price).toFixed(2) : null;

  return (
    <div className="lg:col-span-1">
      <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md sticky top-28">
        <h3 className="font-bold text-white text-xl mb-4">
          {activeTab === 'buy' ? 'Купить токены' : 'Продать токены'}
        </h3>
        {selectedToken ? (
          <div>
            <div className="mb-4 p-3 rounded-lg bg-white-opacity-05">
              <div className="text-white/50 text-xs mb-1">Выбранный токен</div>
              <div className="font-semibold text-white">{selectedToken.companyName}</div>
              {price && <div className="text-white/50 text-sm">${price.toFixed(2)}</div>}
            </div>
            <div className="mb-4">
              <label className="block text-white/70 text-sm mb-2 font-medium">
                {activeTab === 'buy' ? 'Количество токенов' : 'Количество для продажи'}
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => onAmountChange(e.target.value)}
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                placeholder="0"
              />
              {total && (
                <div className="mt-2 text-white/50 text-xs">
                  Сумма: ${total} USDT
                </div>
              )}
            </div>
            <button className="w-full bg-primary-gradient py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl">
              {activeTab === 'buy' ? 'Купить' : 'Продать'}
            </button>
            <div className="mt-4 p-3 rounded-lg bg-white-opacity-05 text-xs text-white/50">
              <div className="mb-2 font-semibold text-white">Информация:</div>
              <ul className="space-y-1">
                <li>• Комиссия: 0.5%</li>
                <li>• Исполнение: мгновенное</li>
                <li>• Ликвидность: высокая</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-white/50">
            Выберите токен для {activeTab === 'buy' ? 'покупки' : 'продажи'}
          </div>
        )}
      </div>
    </div>
  );
};

export default TradePanel;
