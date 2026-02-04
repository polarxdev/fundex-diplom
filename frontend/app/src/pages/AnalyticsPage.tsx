import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';

const AnalyticsPage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  // Примерные данные для графиков (в реальном проекте будут использоваться Chart.js)
  const portfolioValue = [
    { date: '01.09', value: 42000 },
    { date: '08.09', value: 43500 },
    { date: '15.09', value: 45200 },
    { date: '22.09', value: 46800 },
    { date: '30.09', value: 48500 }
  ];

  const dividendHistory = [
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

  const totalInvested = 85000;
  const totalCurrentValue = 102500;
  const totalReturn = totalCurrentValue - totalInvested;
  const totalROI = ((totalReturn / totalInvested) * 100).toFixed(2);
  const totalDividends = 12450;
  const totalReturnWithDividends = totalReturn + totalDividends;

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 py-5 relative">
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h2 className="font-bold mb-1 text-white text-2xl md:text-3xl">Аналитика портфеля</h2>
              <p className="text-white/50 mb-0">Детальный анализ ваших инвестиций и доходности</p>
            </div>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as '7d' | '30d' | '90d' | '1y')}
              className="px-4 py-2 rounded-xl border border-white-opacity-10 bg-white-opacity-05 text-white focus:outline-none focus:ring-2 focus:ring-primary-blue"
            >
              <option value="7d">7 дней</option>
              <option value="30d">30 дней</option>
              <option value="90d">90 дней</option>
              <option value="1y">1 год</option>
            </select>
          </div>

          {/* Основные метрики */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
              <div className="text-white/50 text-sm mb-2">Общая стоимость</div>
              <div className="font-bold text-white text-2xl mb-1">${totalCurrentValue.toLocaleString()}</div>
              <div className={`text-sm ${totalReturn >= 0 ? 'text-success-green' : 'text-red-400'}`}>
                {totalReturn >= 0 ? '+' : ''}${totalReturn.toLocaleString()} ({totalROI}%)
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
                {dividendHistory.map((point, idx) => {
                  const maxValue = Math.max(...dividendHistory.map(p => p.amount));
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

          {/* Распределение по компаниям */}
          <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
            <h3 className="font-bold text-white text-xl mb-4">Распределение портфеля</h3>
            <div className="space-y-4">
              {[
                { name: 'TechStart Inc.', value: 31250, percentage: 30.5, color: 'bg-primary-blue' },
                { name: 'AI Dynamics', value: 18045, percentage: 17.6, color: 'bg-success-green' },
                { name: 'FinTech Innovations', value: 11870, percentage: 11.6, color: 'bg-primary-purple' },
                { name: 'GreenEnergy Solutions', value: 11500, percentage: 11.2, color: 'bg-cyan-gradient-start' },
                { name: 'HealthTech Systems', value: 6600, percentage: 6.4, color: 'bg-pink-gradient-start' },
                { name: 'Blockchain Ventures', value: 4200, percentage: 4.1, color: 'bg-gray' }
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white/70 text-sm">{item.name}</span>
                    <span className="text-white font-semibold">${item.value.toLocaleString()} ({item.percentage}%)</span>
                  </div>
                  <div className="w-full bg-white-opacity-10 rounded-full h-2">
                    <div
                      className={`${item.color} h-2 rounded-full transition-all`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </div>
  );
};

export default AnalyticsPage;

