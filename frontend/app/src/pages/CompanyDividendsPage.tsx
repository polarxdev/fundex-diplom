import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import { useAuth } from '../context/AuthContext';

const CompanyDividendsPage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();

  // Проверка верификации
  if (auth.role !== 'company' || !auth.isCompanyVerified) {
    return (
      <div className="min-h-screen bg-dark-background text-white relative">
        <Header setShowLoginModal={setShowLoginModal} />
        <div className="pt-24 relative">
          <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
          <div className="mx-auto max-w-4xl px-4 py-5 relative">
            <div className="rounded-2xl p-6 border border-yellow-500/30 bg-yellow-500/10 backdrop-blur-md text-center">
              <h2 className="font-bold mb-4 text-white text-2xl">Требуется верификация</h2>
              <p className="text-white/70 mb-6">
                Для управления дивидендами необходимо пройти процедуру KYC/AML верификации.
              </p>
              <button
                onClick={() => navigate('/company/profile')}
                className="bg-primary-gradient px-6 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
              >
                Перейти к верификации
              </button>
            </div>
          </div>
        </div>
        <Footer />
        <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
      </div>
    );
  }
  const [month, setMonth] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [revenue, setRevenue] = useState('');
  const [expenses, setExpenses] = useState('');
  const [profit, setProfit] = useState('');
  const [reportFile, setReportFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dividendHistory = [
    { id: 1, month: 'Сентябрь 2024', profit: 125000, distributed: 100000, investors: 45, status: 'distributed', date: '2024-10-01' },
    { id: 2, month: 'Август 2024', profit: 98000, distributed: 98000, investors: 42, status: 'distributed', date: '2024-09-01' },
    { id: 3, month: 'Июль 2024', profit: 110000, distributed: 110000, investors: 40, status: 'distributed', date: '2024-08-01' },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReportFile(e.target.files[0]);
    }
  };

  const calculateProfit = () => {
    const rev = parseFloat(revenue) || 0;
    const exp = parseFloat(expenses) || 0;
    const prof = rev - exp;
    setProfit(prof.toString());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // В реальном проекте здесь будет вызов API для загрузки отчета
    // и автоматический расчет дивидендов через смарт-контракт
    await new Promise(resolve => setTimeout(resolve, 2000));

    alert('Отчет успешно загружен! Дивиденды будут распределены автоматически.');
    setMonth('');
    setRevenue('');
    setExpenses('');
    setProfit('');
    setReportFile(null);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 py-5 relative">
          <div className="mb-6">
            <h2 className="font-bold mb-1 text-white text-2xl md:text-3xl">Управление дивидендами</h2>
            <p className="text-white/50 mb-0">Загружайте ежемесячные отчеты о прибыли для автоматического распределения дивидендов</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Форма загрузки отчета */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md mb-6">
                <h3 className="font-bold text-white text-xl mb-4">Загрузить отчет о прибыли</h3>
                <form onSubmit={handleSubmit}>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2 font-medium">
                          Месяц <span className="text-red-400">*</span>
                        </label>
                        <select
                          value={month}
                          onChange={(e) => setMonth(e.target.value)}
                          className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                          required
                        >
                          <option value="">Выберите месяц</option>
                          <option value="01">Январь</option>
                          <option value="02">Февраль</option>
                          <option value="03">Март</option>
                          <option value="04">Апрель</option>
                          <option value="05">Май</option>
                          <option value="06">Июнь</option>
                          <option value="07">Июль</option>
                          <option value="08">Август</option>
                          <option value="09">Сентябрь</option>
                          <option value="10">Октябрь</option>
                          <option value="11">Ноябрь</option>
                          <option value="12">Декабрь</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2 font-medium">
                          Год <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="number"
                          value={year}
                          onChange={(e) => setYear(e.target.value)}
                          className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2 font-medium">
                          Выручка (USD) <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="number"
                          value={revenue}
                          onChange={(e) => {
                            setRevenue(e.target.value);
                            calculateProfit();
                          }}
                          className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                          placeholder="0.00"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2 font-medium">
                          Расходы (USD) <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="number"
                          value={expenses}
                          onChange={(e) => {
                            setExpenses(e.target.value);
                            calculateProfit();
                          }}
                          className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                          placeholder="0.00"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-white/70 text-sm mb-2 font-medium">
                        Прибыль (USD)
                      </label>
                      <input
                        type="text"
                        value={profit ? `$${parseFloat(profit).toLocaleString()}` : ''}
                        readOnly
                        className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                        placeholder="Рассчитывается автоматически"
                      />
                    </div>
                    <div>
                      <label className="block text-white/70 text-sm mb-2 font-medium">
                        Финансовый отчет (PDF/Excel) <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="file"
                        accept=".pdf,.xlsx,.xls"
                        onChange={handleFileChange}
                        className="hidden"
                        id="report-file"
                        required
                      />
                      <label
                        htmlFor="report-file"
                        className="block border-2 border-dashed border-white-opacity-20 rounded-xl p-6 bg-white/5 backdrop-blur-sm transition-all hover:border-primary-blue-opacity-50 cursor-pointer"
                      >
                        <div className="text-center">
                          {reportFile ? (
                            <span className="text-success-green">{reportFile.name}</span>
                          ) : (
                            <>
                              <svg className="w-12 h-12 text-white/40 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                              </svg>
                              <span className="text-white/70 text-sm">Нажмите для загрузки отчета</span>
                            </>
                          )}
                        </div>
                      </label>
                    </div>
                    <div className="p-4 rounded-lg bg-primary-blue-opacity-10 border border-primary-blue-opacity-30">
                      <div className="text-white/70 text-sm">
                        <div className="mb-2 font-semibold">Как это работает:</div>
                        <ul className="list-disc list-inside space-y-1 text-xs">
                          <li>После загрузки отчета система автоматически рассчитает дивиденды</li>
                          <li>Дивиденды распределяются пропорционально долям инвесторов</li>
                          <li>Выплаты производятся в USDT или ETH через смарт-контракт</li>
                          <li>Инвесторы получат уведомления о выплате</li>
                        </ul>
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary-gradient py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50"
                    >
                      {isSubmitting ? 'Загрузка...' : 'Загрузить отчет и распределить дивиденды'}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* История выплат */}
            <div className="lg:col-span-1">
              <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                <h3 className="font-bold text-white text-xl mb-4">История выплат</h3>
                <div className="space-y-3">
                  {dividendHistory.map((item) => (
                    <div key={item.id} className="p-3 rounded-lg bg-white-opacity-05">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold text-white text-sm">{item.month}</div>
                          <div className="text-white/50 text-xs">{item.date}</div>
                        </div>
                        <span className="px-2 py-1 rounded text-xs bg-success-green-opacity-20 text-success-green">
                          Выплачено
                        </span>
                      </div>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-white/50">Прибыль:</span>
                          <span className="text-white font-semibold">${item.profit.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/50">Распределено:</span>
                          <span className="text-success-green font-semibold">${item.distributed.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/50">Инвесторов:</span>
                          <span className="text-white">{item.investors}</span>
                        </div>
                      </div>
                    </div>
                  ))}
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

export default CompanyDividendsPage;

