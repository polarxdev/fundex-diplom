import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';

const AdminPage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'companies' | 'investors' | 'transactions' | 'reports'>('companies');

  const pendingCompanies = [
    {
      id: 1,
      name: 'NewTech Solutions',
      legalName: 'NewTech Solutions LLC',
      registrationDate: '2024-10-15',
      status: 'pending',
      kycStatus: 'pending',
      documents: 5,
      industry: 'Технологии'
    },
    {
      id: 2,
      name: 'EcoEnergy Corp',
      legalName: 'EcoEnergy Corporation',
      registrationDate: '2024-10-14',
      status: 'pending',
      kycStatus: 'verifying',
      documents: 5,
      industry: 'Энергетика'
    }
  ];

  const approvedCompanies = [
    {
      id: 3,
      name: 'TechStart Inc.',
      legalName: 'TechStart Inc. LLC',
      registrationDate: '2024-09-01',
      status: 'approved',
      kycStatus: 'approved',
      totalRaised: 1250000,
      activeOfferings: 1,
      investors: 45
    }
  ];

  const recentTransactions = [
    {
      id: 1,
      type: 'investment',
      company: 'TechStart Inc.',
      investor: '0x1234...5678',
      amount: 5000,
      shares: 1000,
      date: '2024-10-15 14:30',
      status: 'completed'
    },
    {
      id: 2,
      type: 'dividend',
      company: 'AI Dynamics',
      investor: '0x9876...5432',
      amount: 375,
      shares: 0,
      date: '2024-10-15 10:00',
      status: 'completed'
    }
  ];

  const handleApproveCompany = (id: number) => {
    alert(`Компания ${id} одобрена`);
  };

  const handleRejectCompany = (id: number) => {
    alert(`Компания ${id} отклонена`);
  };

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 py-5 relative">
          <div className="mb-6">
            <h2 className="font-bold mb-1 text-white text-2xl md:text-3xl">Административная панель</h2>
            <p className="text-white/50 mb-0">Управление платформой и модерация</p>
          </div>

          {/* Табы */}
          <div className="flex gap-2 mb-6 flex-wrap">
            <button
              onClick={() => setActiveTab('companies')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'companies'
                  ? 'bg-primary-gradient text-white shadow-lg'
                  : 'bg-white-opacity-05 text-white/70 hover:bg-white-opacity-10'
              }`}
            >
              Компании
            </button>
            <button
              onClick={() => setActiveTab('investors')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'investors'
                  ? 'bg-primary-gradient text-white shadow-lg'
                  : 'bg-white-opacity-05 text-white/70 hover:bg-white-opacity-10'
              }`}
            >
              Инвесторы
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'transactions'
                  ? 'bg-primary-gradient text-white shadow-lg'
                  : 'bg-white-opacity-05 text-white/70 hover:bg-white-opacity-10'
              }`}
            >
              Транзакции
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'reports'
                  ? 'bg-primary-gradient text-white shadow-lg'
                  : 'bg-white-opacity-05 text-white/70 hover:bg-white-opacity-10'
              }`}
            >
              Отчеты
            </button>
          </div>

          {/* Контент табов */}
          {activeTab === 'companies' && (
            <div className="space-y-6">
              {/* Ожидающие одобрения */}
              <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                <h3 className="font-bold text-white text-xl mb-4">Ожидающие одобрения ({pendingCompanies.length})</h3>
                <div className="space-y-4">
                  {pendingCompanies.map((company) => (
                    <div key={company.id} className="p-4 rounded-lg bg-white-opacity-05 border border-white-opacity-10">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="font-bold text-white text-lg">{company.name}</div>
                          <div className="text-white/50 text-sm">{company.legalName}</div>
                          <div className="text-white/40 text-xs mt-1">Регистрация: {company.registrationDate}</div>
                        </div>
                        <div className="flex gap-2">
                          <span className={`px-3 py-1 rounded text-xs ${
                            company.kycStatus === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                            company.kycStatus === 'verifying' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {company.kycStatus === 'pending' ? 'Ожидает' :
                             company.kycStatus === 'verifying' ? 'Проверка' : 'Неизвестно'}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3 text-sm">
                        <div>
                          <div className="text-white/50 text-xs">Отрасль</div>
                          <div className="text-white">{company.industry}</div>
                        </div>
                        <div>
                          <div className="text-white/50 text-xs">Документов</div>
                          <div className="text-white">{company.documents}</div>
                        </div>
                        <div>
                          <div className="text-white/50 text-xs">Статус KYC</div>
                          <div className="text-white">{company.kycStatus}</div>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleApproveCompany(company.id)}
                          className="px-4 py-2 rounded-lg bg-success-green-opacity-20 text-success-green border border-success-green-opacity-50 hover:bg-success-green-opacity-30 transition-all"
                        >
                          Одобрить
                        </button>
                        <button
                          onClick={() => handleRejectCompany(company.id)}
                          className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30 transition-all"
                        >
                          Отклонить
                        </button>
                        <button className="px-4 py-2 rounded-lg bg-white-opacity-10 text-white border border-white-opacity-20 hover:bg-white-opacity-20 transition-all">
                          Просмотр
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Одобренные компании */}
              <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
                <h3 className="font-bold text-white text-xl mb-4">Одобренные компании ({approvedCompanies.length})</h3>
                <div className="space-y-4">
                  {approvedCompanies.map((company) => (
                    <div key={company.id} className="p-4 rounded-lg bg-white-opacity-05 border border-white-opacity-10">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="font-bold text-white text-lg">{company.name}</div>
                          <div className="text-white/50 text-sm">{company.legalName}</div>
                        </div>
                        <span className="px-3 py-1 rounded text-xs bg-success-green-opacity-20 text-success-green">
                          Одобрена
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-white/50 text-xs">Привлечено</div>
                          <div className="text-white font-semibold">${company.totalRaised.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-white/50 text-xs">Активных размещений</div>
                          <div className="text-white font-semibold">{company.activeOfferings}</div>
                        </div>
                        <div>
                          <div className="text-white/50 text-xs">Инвесторов</div>
                          <div className="text-white font-semibold">{company.investors}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
              <h3 className="font-bold text-white text-xl mb-4">Последние транзакции</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white-opacity-10">
                      <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Тип</th>
                      <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Компания</th>
                      <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Инвестор</th>
                      <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Сумма</th>
                      <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Акций</th>
                      <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Дата</th>
                      <th className="text-left py-3 px-4 text-white/70 text-sm font-semibold">Статус</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTransactions.map((tx) => (
                      <tr key={tx.id} className="border-b border-white-opacity-5 hover:bg-white-opacity-05 transition-colors">
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs ${
                            tx.type === 'investment' ? 'bg-primary-blue-opacity-20 text-primary-blue' :
                            'bg-success-green-opacity-20 text-success-green'
                          }`}>
                            {tx.type === 'investment' ? 'Инвестиция' : 'Дивиденд'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-white">{tx.company}</td>
                        <td className="py-3 px-4 text-white/70 text-sm font-mono">{tx.investor}</td>
                        <td className="py-3 px-4 text-white font-semibold">${tx.amount.toLocaleString()}</td>
                        <td className="py-3 px-4 text-white/70">{tx.shares > 0 ? tx.shares.toLocaleString() : '-'}</td>
                        <td className="py-3 px-4 text-white/70 text-sm">{tx.date}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 rounded text-xs bg-success-green-opacity-20 text-success-green">
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
              <h3 className="font-bold text-white text-xl mb-4">Отчеты и статистика</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-white-opacity-05">
                  <div className="text-white/50 text-sm mb-2">Всего компаний</div>
                  <div className="font-bold text-white text-2xl">12</div>
                  <div className="text-white/50 text-xs mt-1">8 активных</div>
                </div>
                <div className="p-4 rounded-lg bg-white-opacity-05">
                  <div className="text-white/50 text-sm mb-2">Всего инвесторов</div>
                  <div className="font-bold text-white text-2xl">245</div>
                  <div className="text-white/50 text-xs mt-1">+15 за месяц</div>
                </div>
                <div className="p-4 rounded-lg bg-white-opacity-05">
                  <div className="text-white/50 text-sm mb-2">Объем транзакций</div>
                  <div className="font-bold text-white text-2xl">$2.5M</div>
                  <div className="text-white/50 text-xs mt-1">За все время</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'investors' && (
            <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
              <h3 className="font-bold text-white text-xl mb-4">Список инвесторов</h3>
              <div className="text-white/50 text-sm">
                Функционал управления инвесторами будет добавлен в следующей версии
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </div>
  );
};

export default AdminPage;

