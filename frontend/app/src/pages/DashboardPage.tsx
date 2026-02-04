import { useState } from 'react';
import LoginModal from '../components/LoginModal';
import '@rainbow-me/rainbowkit/styles.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CompanyItem from '../components/CompanyItem';

const DashboardPage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState<string>('all');
  const [ratingFilter, setRatingFilter] = useState<string>('all');

  const companies = [
    {
      id: 1,
      name: 'TechStart Inc.',
      marketCap: '$125M', 
      yearsOnMarket: 3,
      rating: 4.8
    },
    {
      id: 2,
      name: 'GreenEnergy Solutions',
      marketCap: '$89M',
      yearsOnMarket: 5,
      rating: 4.6
    },
    {
      id: 3,
      name: 'FinTech Innovations',
      marketCap: '$250M',
      yearsOnMarket: 7,
      rating: 4.9
    },
    {
      id: 4,
      name: 'HealthTech Systems',
      marketCap: '$180M',
      yearsOnMarket: 4,
      rating: 4.5
    },
    {
      id: 5,
      name: 'AI Dynamics',
      marketCap: '$320M',
      yearsOnMarket: 6,
      rating: 4.7
    },
    {
      id: 6,
      name: 'Blockchain Ventures',
      marketCap: '$95M',
      yearsOnMarket: 2,
      rating: 4.3
    },
    {
      id: 7,
      name: 'TechStart Inc.',
      marketCap: '$125M', 
      yearsOnMarket: 3,
      rating: 4.8
    },
    {
      id: 8,
      name: 'GreenEnergy Solutions',
      marketCap: '$89M',
      yearsOnMarket: 5,
      rating: 4.6
    },
    {
      id: 9,
      name: 'FinTech Innovations',
      marketCap: '$250M',
      yearsOnMarket: 7,
      rating: 4.9
    },
    {
      id: 10,
      name: 'HealthTech Systems',
      marketCap: '$180M',
      yearsOnMarket: 4,
      rating: 4.5
    },
    {
      id: 11,
      name: 'AI Dynamics',
      marketCap: '$320M',
      yearsOnMarket: 6,
      rating: 4.7
    },
    {
      id: 12,
      name: 'Blockchain Ventures',
      marketCap: '$95M',
      yearsOnMarket: 2,
      rating: 2.0
    }
  ];

  // Добавляем отрасль к компаниям для фильтрации
  const companiesWithIndustry = companies.map((company, idx) => ({
    ...company,
    industry: ['Технологии', 'Энергетика', 'Финансы', 'Здравоохранение', 'Технологии', 'Блокчейн',
                'Технологии', 'Энергетика', 'Финансы', 'Здравоохранение', 'Технологии', 'Блокчейн'][idx]
  }));

  // Фильтрация
  const filteredCompanies = companiesWithIndustry.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = industryFilter === 'all' || company.industry === industryFilter;
    const matchesRating = ratingFilter === 'all' || 
      (ratingFilter === 'high' && company.rating >= 4.5) ||
      (ratingFilter === 'medium' && company.rating >= 3.5 && company.rating < 4.5) ||
      (ratingFilter === 'low' && company.rating < 3.5);
    return matchesSearch && matchesIndustry && matchesRating;
  });

  const industries = Array.from(new Set(companiesWithIndustry.map(c => c.industry)));

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        {/* Radial overlay */}
        <div
          className="bg-radial-gradient absolute inset-0 pointer-events-none"
        />
        <div className="mx-auto max-w-7xl px-4 py-5 relative">
          <div className="mb-6">
            <h2 className="font-bold mb-1 text-white text-2xl md:text-3xl">Dashboard</h2>
            <p className="text-white/50 mb-0">Инвестируйте в перспективные компании</p>
          </div>

          {/* Поиск и фильтры */}
          <div className="mb-6 space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск компаний..."
                  className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                />
              </div>
              <div>
                <select
                  value={industryFilter}
                  onChange={(e) => setIndustryFilter(e.target.value)}
                  className="w-full md:w-48 px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                >
                  <option value="all">Все отрасли</option>
                  {industries.map(industry => (
                    <option key={industry} value={industry}>{industry}</option>
                  ))}
                </select>
              </div>
              <div>
                <select
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(e.target.value)}
                  className="w-full md:w-48 px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                >
                  <option value="all">Все рейтинги</option>
                  <option value="high">Высокий (4.5+)</option>
                  <option value="medium">Средний (3.5-4.5)</option>
                  <option value="low">Низкий (&lt;3.5)</option>
                </select>
              </div>
            </div>
            {filteredCompanies.length !== companies.length && (
              <div className="text-white/50 text-sm">
                Найдено компаний: {filteredCompanies.length} из {companies.length}
              </div>
            )}
          </div>

          <div className="mb-4">
            <h4 className="font-bold mb-3 text-white text-xl">Доступные компании</h4>
            {filteredCompanies.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCompanies.map((company) => (
                  <CompanyItem
                    key={company.id}
                    id={company.id}
                    name={company.name}
                    marketCap={company.marketCap}
                    yearsOnMarket={company.yearsOnMarket}
                    rating={company.rating}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-white/50">
                <div className="text-lg mb-2">Компании не найдены</div>
                <div className="text-sm">Попробуйте изменить параметры поиска или фильтры</div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
      {/* Login Modal */}
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </div>
  );
};

export default DashboardPage;