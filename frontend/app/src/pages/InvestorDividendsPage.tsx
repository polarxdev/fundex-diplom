import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';

const InvestorDividendsPage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);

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

  const totalDividends = dividendHistory.reduce((sum, item) => sum + item.amount, 0);
  const thisMonthDividends = dividendHistory
    .filter(item => item.month.includes('Сентябрь'))
    .reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 py-5 relative">
          <div className="mb-6">
            <h2 className="font-bold mb-1 text-white text-2xl md:text-3xl">История дивидендов</h2>
            <p className="text-white/50 mb-0">Отслеживайте все выплаты дивидендов по вашим инвестициям</p>
          </div>

          {/* Статистика */}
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
          <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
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

          {/* Информация */}
          <div className="mt-6 rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
            <h3 className="font-bold text-white text-xl mb-4">Как работают дивиденды</h3>
            <div className="space-y-3 text-white/70 text-sm">
              <div className="flex items-start gap-3">
                <span className="text-primary-blue text-lg">1.</span>
                <div>
                  <div className="font-semibold text-white mb-1">Ежемесячные выплаты</div>
                  <div>Компании загружают отчеты о прибыли в конце каждого месяца</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary-blue text-lg">2.</span>
                <div>
                  <div className="font-semibold text-white mb-1">Автоматический расчет</div>
                  <div>Смарт-контракт автоматически рассчитывает дивиденды пропорционально вашим долям</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary-blue text-lg">3.</span>
                <div>
                  <div className="font-semibold text-white mb-1">Мгновенное получение</div>
                  <div>Дивиденды переводятся на ваш кошелек в USDT или ETH в течение 24 часов</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary-blue text-lg">4.</span>
                <div>
                  <div className="font-semibold text-white mb-1">Уведомления</div>
                  <div>Вы получаете email и push-уведомления о каждой выплате</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </div>
  );
};

export default InvestorDividendsPage;

