import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';

type TabType = 'profile' | 'dividends' | 'analytics';

interface Investment {
  id: number;
  companyName: string;
  shares: number;
  investedAmount: number;
  currentValue: number;
  purchaseDate: string;
  returnPercentage: number;
}

const InvestorProfilePage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('profile');

  // Пример данных о вложениях
  const investments: Investment[] = [
    {
      id: 1,
      companyName: 'TechStart Inc.',
      shares: 5000,
      investedAmount: 25000,
      currentValue: 31250,
      purchaseDate: '15 Mar 2024',
      returnPercentage: 25.0
    },
    {
      id: 2,
      companyName: 'GreenEnergy Solutions',
      shares: 2000,
      investedAmount: 10000,
      currentValue: 11500,
      purchaseDate: '22 Apr 2024',
      returnPercentage: 15.0
    },
    {
      id: 3,
      companyName: 'AI Dynamics',
      shares: 1500,
      investedAmount: 7500,
      currentValue: 8250,
      purchaseDate: '10 May 2024',
      returnPercentage: 10.0
    },
    {
      id: 4,
      companyName: 'FinTech Innovations',
      shares: 3000,
      investedAmount: 15000,
      currentValue: 18000,
      purchaseDate: '05 Jun 2024',
      returnPercentage: 20.0
    },
    {
      id: 5,
      companyName: 'HealthTech Systems',
      shares: 1200,
      investedAmount: 6000,
      currentValue: 6600,
      purchaseDate: '18 Jul 2024',
      returnPercentage: 10.0
    },
    {
      id: 6,
      companyName: 'Blockchain Ventures',
      shares: 800,
      investedAmount: 4000,
      currentValue: 4200,
      purchaseDate: '01 Aug 2024',
      returnPercentage: 5.0
    }
  ];

  const totalInvested = investments.reduce((sum, inv) => sum + inv.investedAmount, 0);
  const totalCurrentValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalReturn = totalCurrentValue - totalInvested;
  const totalReturnPercentage = ((totalReturn / totalInvested) * 100).toFixed(2);

  const totalDividends = 12450;
  const lastDividend = { amount: 1120, date: '10 Oct 2024' };

  // Данные для дивидендов
  const dividendHistory = [
    {
      id: 1,
      companyName: 'TechStart Inc.',
      month: 'Сентябрь 2024',
      amount: 1250.50,
      shares: 5000,
      dividendPerShare: 0.25,
      date: '2024-10-01',
      status: 'received',
      currency: 'USDT'
    },
    {
      id: 2,
      companyName: 'GreenEnergy Solutions',
      month: 'Сентябрь 2024',
      amount: 450.75,
      shares: 2000,
      dividendPerShare: 0.225,
      date: '2024-10-01',
      status: 'received',
      currency: 'USDT'
    },
    {
      id: 3,
      companyName: 'AI Dynamics',
      month: 'Август 2024',
      amount: 375.00,
      shares: 1500,
      dividendPerShare: 0.25,
      date: '2024-09-01',
      status: 'received',
      currency: 'USDT'
    },
    {
      id: 4,
      companyName: 'TechStart Inc.',
      month: 'Август 2024',
      amount: 1200.00,
      shares: 5000,
      dividendPerShare: 0.24,
      date: '2024-09-01',
      status: 'received',
      currency: 'USDT'
    },
  ];

  const thisMonthDividends = dividendHistory
    .filter(item => item.month.includes('Сентябрь'))
    .reduce((sum, item) => sum + item.amount, 0);

  // Данные для аналитики
  const portfolioValue = [
    { date: '01.09', value: 42000 },
    { date: '08.09', value: 43500 },
    { date: '15.09', value: 45200 },
    { date: '22.09', value: 46800 },
    { date: '30.09', value: 48500 }
  ];

  const dividendHistoryChart = [
    { month: 'Январь', amount: 1200 },
    { month: 'Февраль', amount: 1350 },
    { month: 'Март', amount: 1100 },
    { month: 'Апрель', amount: 1450 },
    { month: 'Май', amount: 1300 },
    { month: 'Июнь', amount: 1500 }
  ];

  const topPerformers = [
    { company: 'TechStart Inc.', roi: 25.5, invested: 25000, current: 31250 },
    { company: 'AI Dynamics', roi: 20.3, invested: 15000, current: 18045 },
    { company: 'FinTech Innovations', roi: 18.7, invested: 10000, current: 11870 }
  ];

  const totalReturnWithDividends = totalReturn + totalDividends;

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 py-5 relative">
          <div className="mb-6">
            <h2 className="font-bold mb-1 text-white text-2xl md:text-3xl">Профиль инвестора</h2>
            <p className="text-white/50 mb-0">Управляйте своими инвестициями и отслеживайте доходность</p>
          </div>

          {/* Табы */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'profile'
                  ? 'bg-primary-gradient text-white shadow-lg'
                  : 'bg-white-opacity-05 text-white/70 hover:bg-white-opacity-10'
              }`}
            >
              Мои вложения
            </button>
            <button
              onClick={() => setActiveTab('dividends')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'dividends'
                  ? 'bg-primary-gradient text-white shadow-lg'
                  : 'bg-white-opacity-05 text-white/70 hover:bg-white-opacity-10'
              }`}
            >
              Дивиденды
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'analytics'
                  ? 'bg-primary-gradient text-white shadow-lg'
                  : 'bg-white-opacity-05 text-white/70 hover:bg-white-opacity-10'
              }`}
            >
              Аналитика
            </button>
          </div>

          {/* Контент табов */}
          {activeTab === 'profile' && (
            <>
              {/* Статистика */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <div className="text-white/50 text-sm mb-2">Общая стоимость портфеля</div>
                  <div className="font-bold text-white text-2xl mb-1">${totalCurrentValue.toLocaleString()}</div>
                  <div className={`text-sm ${totalReturn >= 0 ? 'text-success-green' : 'text-red-400'}`}>
                    {totalReturn >= 0 ? '+' : ''}${totalReturn.toLocaleString()} ({totalReturnPercentage}%)
                  </div>
                </div>
                <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <div className="text-white/50 text-sm mb-2">Дивиденды за год</div>
                  <div className="font-bold text-white text-2xl mb-1">${totalDividends.toLocaleString()}</div>
                  <div className="text-white/50 text-sm">
                    Последняя выплата: ${lastDividend.amount.toLocaleString()}
                  </div>
                </div>
                <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <div className="text-white/50 text-sm mb-2">Всего вложено</div>
                  <div className="font-bold text-white text-2xl mb-1">${totalInvested.toLocaleString()}</div>
                  <div className="text-white/50 text-sm">
                    {investments.length} {investments.length === 1 ? 'компания' : 'компаний'}
                  </div>
                </div>
              </div>

              {/* Секция "Мои вложения" */}
              <div className="mb-4">
                <h4 className="font-bold mb-4 text-white text-xl">Мои вложения</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {investments.map((investment) => (
                    <div
                      key={investment.id}
                      className="border-2 border-white/10 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary-blue-opacity-50 bg-white-opacity-05 backdrop-blur-md"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <h5 className="font-bold text-white text-lg mb-0">{investment.companyName}</h5>
                        <span
                          className={`px-2 py-1 rounded-lg text-xs font-semibold ${
                            investment.returnPercentage >= 0
                              ? 'bg-success-green-opacity-20 text-success-green'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {investment.returnPercentage >= 0 ? '+' : ''}
                          {investment.returnPercentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="space-y-3 mb-4">
                        <div className="flex justify-between items-center">
                          <span className="text-white/50 text-sm">Количество акций</span>
                          <span className="font-bold text-white">
                            {investment.shares.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-white/50 text-sm">Вложено</span>
                          <span className="font-bold text-white">
                            ${investment.investedAmount.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-white/50 text-sm">Текущая стоимость</span>
                          <span className="font-bold text-white">
                            ${investment.currentValue.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-white-opacity-10">
                          <span className="text-white/50 text-sm">Прибыль/Убыток</span>
                          <span
                            className={`font-bold ${
                              investment.currentValue - investment.investedAmount >= 0
                                ? 'text-success-green'
                                : 'text-red-400'
                            }`}
                          >
                            {investment.currentValue - investment.investedAmount >= 0 ? '+' : ''}
                            ${(investment.currentValue - investment.investedAmount).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-white/50 text-xs">Дата покупки</span>
                          <span className="text-white/70 text-xs">{investment.purchaseDate}</span>
                        </div>
                      </div>
                      <button
                        className="w-full py-2 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl bg-primary-gradient"
                      >
                        Подробнее
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'dividends' && (
            <>
              {/* Статистика дивидендов */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <div className="text-white/50 text-sm mb-2">Всего получено</div>
                  <div className="font-bold text-white text-2xl mb-1">${totalDividends.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                  <div className="text-white/50 text-sm">За весь период</div>
                </div>
                <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <div className="text-white/50 text-sm mb-2">За текущий месяц</div>
                  <div className="font-bold text-white text-2xl mb-1">${thisMonthDividends.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                  <div className="text-white/50 text-sm">Сентябрь 2024</div>
                </div>
                <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <div className="text-white/50 text-sm mb-2">Средний доход</div>
                  <div className="font-bold text-white text-2xl mb-1">${(totalDividends / dividendHistory.length).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                  <div className="text-white/50 text-sm">На выплату</div>
                </div>
              </div>

              {/* История выплат */}
              <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md mb-6">
                <h3 className="font-bold text-white text-xl mb-4">История выплат</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white-opacity-10">
                        <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Компания</th>
                        <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Период</th>
                        <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Акций</th>
                        <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Див. на акцию</th>
                        <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Сумма</th>
                        <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Дата</th>
                        <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Статус</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dividendHistory.map((item) => (
                        <tr key={item.id} className="border-b border-white-opacity-5 hover:bg-white-opacity-05 transition-colors">
                          <td className="py-3 px-4">
                            <div className="font-semibold text-white">{item.companyName}</div>
                          </td>
                          <td className="py-3 px-4 text-white/70 text-sm">{item.month}</td>
                          <td className="py-3 px-4 text-white/70 text-sm">{item.shares.toLocaleString()}</td>
                          <td className="py-3 px-4 text-white/70 text-sm">${item.dividendPerShare.toFixed(3)}</td>
                          <td className="py-3 px-4">
                            <div className="font-bold text-success-green">${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                            <div className="text-white/40 text-xs">{item.currency}</div>
                          </td>
                          <td className="py-3 px-4 text-white/70 text-sm">{item.date}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-1 rounded text-xs bg-success-green-opacity-20 text-success-green">
                              Получено
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'analytics' && (
            <>
              {/* Основные метрики */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <div className="text-white/50 text-sm mb-2">Общая стоимость</div>
                  <div className="font-bold text-white text-2xl mb-1">${totalCurrentValue.toLocaleString()}</div>
                  <div className={`text-sm ${totalReturn >= 0 ? 'text-success-green' : 'text-red-400'}`}>
                    {totalReturn >= 0 ? '+' : ''}${totalReturn.toLocaleString()} ({totalReturnPercentage}%)
                  </div>
                </div>
                <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <div className="text-white/50 text-sm mb-2">Всего вложено</div>
                  <div className="font-bold text-white text-2xl mb-1">${totalInvested.toLocaleString()}</div>
                  <div className="text-white/50 text-sm">6 компаний</div>
                </div>
                <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <div className="text-white/50 text-sm mb-2">Дивиденды</div>
                  <div className="font-bold text-white text-2xl mb-1">${totalDividends.toLocaleString()}</div>
                  <div className="text-white/50 text-sm">За период</div>
                </div>
                <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <div className="text-white/50 text-sm mb-2">Общая доходность</div>
                  <div className="font-bold text-white text-2xl mb-1">${totalReturnWithDividends.toLocaleString()}</div>
                  <div className={`text-sm ${totalReturnWithDividends >= 0 ? 'text-success-green' : 'text-red-400'}`}>
                    {((totalReturnWithDividends / totalInvested) * 100).toFixed(2)}% ROI
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* График стоимости портфеля */}
                <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <h3 className="font-bold text-white text-xl mb-4">Динамика стоимости портфеля</h3>
                  <div className="h-64 flex items-end justify-between gap-2">
                    {portfolioValue.map((point, idx) => {
                      const maxValue = Math.max(...portfolioValue.map(p => p.value));
                      const height = (point.value / maxValue) * 100;
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center">
                          <div className="w-full flex items-end justify-center mb-2" style={{ height: '200px' }}>
                            <div
                              className="w-full bg-primary-gradient rounded-t transition-all hover:opacity-80"
                              style={{ height: `${height}%`, minHeight: '4px' }}
                              title={`$${point.value.toLocaleString()}`}
                            />
                          </div>
                          <div className="text-white/50 text-xs">{point.date}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* График дивидендов */}
                <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                  <h3 className="font-bold text-white text-xl mb-4">История дивидендов</h3>
                  <div className="h-64 flex items-end justify-between gap-2">
                    {dividendHistoryChart.map((point, idx) => {
                      const maxValue = Math.max(...dividendHistoryChart.map(p => p.amount));
                      const height = (point.amount / maxValue) * 100;
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center">
                          <div className="w-full flex items-end justify-center mb-2" style={{ height: '200px' }}>
                            <div
                              className="w-full bg-success-green rounded-t transition-all hover:opacity-80"
                              style={{ height: `${height}%`, minHeight: '4px' }}
                              title={`$${point.amount.toLocaleString()}`}
                            />
                          </div>
                          <div className="text-white/50 text-xs">{point.month}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Топ-перформеры */}
              <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md mb-6">
                <h3 className="font-bold text-white text-xl mb-4">Лучшие инвестиции</h3>
                <div className="space-y-3">
                  {topPerformers.map((performer, idx) => (
                    <div key={idx} className="p-4 rounded-lg bg-white-opacity-05">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold text-white">{performer.company}</div>
                          <div className="text-white/50 text-sm">ROI: {performer.roi}%</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-success-green text-lg">+{performer.roi}%</div>
                          <div className="text-white/50 text-xs">
                            ${performer.invested.toLocaleString()} → ${performer.current.toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-white-opacity-10 rounded-full h-2">
                        <div
                          className="bg-success-green h-2 rounded-full"
                          style={{ width: `${Math.min(performer.roi, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </div>
  );
};

export default InvestorProfilePage;
