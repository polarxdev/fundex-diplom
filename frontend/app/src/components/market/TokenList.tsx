import type { MarketToken, PortfolioToken } from '../../types/market';

type Token = MarketToken | PortfolioToken;

interface TokenListProps {
  tokens: Token[];
  selectedTokenId: number | null;
  onSelect: (id: number) => void;
}

const TokenList: React.FC<TokenListProps> = ({ tokens, selectedTokenId, onSelect }) => {
  return (
    <div className="space-y-3">
      {tokens.map((token) => (
        <div
          key={token.id}
          onClick={() => onSelect(token.id)}
          className={`p-4 rounded-lg border cursor-pointer transition-all ${
            selectedTokenId === token.id
              ? 'border-primary-blue bg-primary-blue-opacity-10'
              : 'border-white-opacity-10 bg-white-opacity-05 hover:border-white-opacity-20'
          }`}
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="font-bold text-white text-lg">{token.companyName}</div>
              <div className="text-white/50 text-sm">{token.symbol}</div>
            </div>
            {'price' in token && (
              <div className="text-right">
                <div className="font-bold text-white text-lg">${token.price.toFixed(2)}</div>
                <div
                  className={`text-sm ${
                    token.change24h >= 0 ? 'text-success-green' : 'text-red-400'
                  }`}
                >
                  {token.change24h >= 0 ? '+' : ''}
                  {token.change24h.toFixed(2)}%
                </div>
              </div>
            )}
            {'balance' in token && (
              <div className="text-right">
                <div className="font-bold text-white text-lg">
                  {token.balance.toLocaleString()} {token.symbol}
                </div>
                <div
                  className={`text-sm ${
                    token.profit >= 0 ? 'text-success-green' : 'text-red-400'
                  }`}
                >
                  {token.profit >= 0 ? '+' : ''}${token.profit.toLocaleString()} (
                  {token.profitPercentage >= 0 ? '+' : ''}
                  {token.profitPercentage.toFixed(1)}%)
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4 text-xs text-white/50 pt-3 border-t border-white-opacity-10">
            {'price' in token ? (
              <>
                <div>
                  <div>Объем 24ч</div>
                  <div className="text-white font-semibold">${token.volume24h.toLocaleString()}</div>
                </div>
                <div>
                  <div>Ликвидность</div>
                  <div className="text-white font-semibold">${token.liquidity.toLocaleString()}</div>
                </div>
                <div>
                  <div>Держателей</div>
                  <div className="text-white font-semibold">{token.holders}</div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div>Текущая цена</div>
                  <div className="text-white font-semibold">${token.currentPrice.toFixed(2)}</div>
                </div>
                <div>
                  <div>Общая стоимость</div>
                  <div className="text-white font-semibold">${token.totalValue.toLocaleString()}</div>
                </div>
                <div>
                  <div>Средняя цена покупки</div>
                  <div className="text-white font-semibold">${token.avgPurchasePrice.toFixed(2)}</div>
                </div>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TokenList;
