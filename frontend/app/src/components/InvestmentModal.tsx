import { useState, useEffect } from 'react';
import { useAccount, useBalance } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAuth } from '../context/AuthContext';

interface Offering {
  id: number;
  title: string;
  totalShares: number;
  soldShares: number;
  pricePerShare: number;
  totalAmount: number;
  raisedAmount: number;
  minInvestment: number;
  description: string;
}

interface InvestmentModalProps {
  show: boolean;
  onHide: () => void;
  offering: Offering;
  companyName: string;
}

const InvestmentModal: React.FC<InvestmentModalProps> = ({ show, onHide, offering, companyName }) => {
  const { isConnected, address } = useAccount();
  const { data: balance } = useBalance({ address });
  const { role } = useAuth();
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [sharesCount, setSharesCount] = useState(0);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (investmentAmount) {
      const amount = parseFloat(investmentAmount);
      if (!isNaN(amount) && amount >= offering.minInvestment) {
        const shares = Math.floor(amount / offering.pricePerShare);
        setSharesCount(shares);
        setError('');
      } else if (amount < offering.minInvestment) {
        setError(`Минимальная сумма инвестиции: $${offering.minInvestment} USDT`);
        setSharesCount(0);
      } else {
        setError('');
        setSharesCount(0);
      }
    } else {
      setSharesCount(0);
      setError('');
    }
  }, [investmentAmount, offering.pricePerShare, offering.minInvestment]);

  const handleInvestment = async () => {
    if (!isConnected) {
      setError('Пожалуйста, подключите кошелек');
      return;
    }

    if (role !== 'investor') {
      setError('Только инвесторы могут инвестировать');
      return;
    }

    const amount = parseFloat(investmentAmount);
    if (isNaN(amount) || amount < offering.minInvestment) {
      setError(`Минимальная сумма инвестиции: $${offering.minInvestment} USDT`);
      return;
    }

    // Проверка баланса (в реальном проекте нужно конвертировать USDT)
    const balanceInUSD = parseFloat(balance?.formatted || '0');
    if (balanceInUSD < amount) {
      setError('Недостаточно средств на балансе');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      // В реальном проекте здесь будет вызов смарт-контракта
      // await investInCompany(offering.id, amount, address);
      
      // Имитация транзакции
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert(`Успешно! Вы инвестировали $${amount} USDT и получили ${sharesCount} акций.`);
      setInvestmentAmount('');
      onHide();
    } catch (err) {
      setError('Ошибка при выполнении транзакции. Попробуйте еще раз.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAmountChange = (value: string) => {
    // Разрешаем только числа и точку
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setInvestmentAmount(value);
    }
  };

  const quickAmounts = [100, 500, 1000, 5000];

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onHide} />
      <div className="relative z-10 w-full max-w-md rounded-2xl p-6 border border-white-opacity-10 bg-dark-background backdrop-blur-md">
        <div className="bg-radial-gradient absolute inset-0 rounded-2xl pointer-events-none" />
        <div className="relative">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-white text-xl">Инвестировать в {companyName}</h3>
            <button
              onClick={onHide}
              className="text-white/50 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mb-4 p-4 rounded-lg bg-white-opacity-05">
            <div className="text-white/50 text-sm mb-1">Предложение</div>
            <div className="font-semibold text-white">{offering.title}</div>
            <div className="text-white/50 text-sm mt-2">
              Цена за акцию: <span className="text-white font-semibold">${offering.pricePerShare.toFixed(2)}</span>
            </div>
          </div>

          {!isConnected ? (
            <div className="mb-4">
              <div className="text-white/70 text-sm mb-3">Подключите кошелек для инвестирования</div>
              <div className="flex justify-center">
                <ConnectButton />
              </div>
            </div>
          ) : (
            <>
              <div className="mb-4">
                <label className="block text-white/70 text-sm mb-2 font-medium">
                  Сумма инвестиции (USDT) <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={investmentAmount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                  placeholder={`Минимум $${offering.minInvestment}`}
                />
                {balance && (
                  <div className="text-white/50 text-xs mt-1">
                    Доступно: {parseFloat(balance.formatted).toFixed(4)} {balance.symbol}
                  </div>
                )}
              </div>

              {/* Быстрые суммы */}
              <div className="mb-4">
                <div className="text-white/50 text-xs mb-2">Быстрый выбор:</div>
                <div className="flex gap-2 flex-wrap">
                  {quickAmounts.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setInvestmentAmount(amount.toString())}
                      className="px-3 py-1 rounded-lg border border-white-opacity-20 text-white/70 text-sm hover:bg-white-opacity-10 transition-all"
                    >
                      ${amount}
                    </button>
                  ))}
                </div>
              </div>

              {/* Расчет акций */}
              {sharesCount > 0 && (
                <div className="mb-4 p-4 rounded-lg bg-primary-blue-opacity-10 border border-primary-blue-opacity-30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white/70 text-sm">Вы получите:</span>
                    <span className="font-bold text-white text-lg">{sharesCount.toLocaleString()} акций</span>
                  </div>
                  <div className="text-white/50 text-xs">
                    ${investmentAmount} ÷ ${offering.pricePerShare.toFixed(2)} = {sharesCount} акций
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500/50">
                  <div className="text-red-400 text-sm">{error}</div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={onHide}
                  className="flex-1 px-4 py-3 rounded-xl font-semibold border border-white-opacity-20 text-white transition-all duration-300 hover:bg-white-opacity-10"
                >
                  Отмена
                </button>
                <button
                  onClick={handleInvestment}
                  disabled={!investmentAmount || sharesCount === 0 || isProcessing || !!error}
                  className="flex-1 bg-primary-gradient px-4 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? 'Обработка...' : 'Инвестировать'}
                </button>
              </div>

              <div className="mt-4 p-3 rounded-lg bg-white-opacity-05">
                <div className="text-white/50 text-xs">
                  <div className="mb-1">⚠️ Внимание:</div>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Инвестиции сопряжены с рисками</li>
                    <li>Минимальная сумма: ${offering.minInvestment} USDT</li>
                    <li>Транзакция будет выполнена через смарт-контракт</li>
                    <li>Комиссия платформы: 2%</li>
                  </ul>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvestmentModal;

