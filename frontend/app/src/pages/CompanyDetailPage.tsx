import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import CompanySummaryCard from '../components/company/detail/CompanySummaryCard';
import OfferingSidebar from '../components/company/detail/OfferingSidebar';
import type { DetailedOffering } from '../types/company';

const CompanyDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const company = {
    id: id ? parseInt(id) : 1,
    name: 'TechStart Inc.',
    legalName: 'TechStart Inc. LLC',
    description:
      'TechStart Inc. - инновационная технологическая компания, специализирующаяся на разработке решений в области искусственного интеллекта и машинного обучения. Мы создаем продукты, которые трансформируют бизнес-процессы и повышают эффективность компаний по всему миру.',
    detailedDescription: `TechStart Inc. была основана в 2021 году группой опытных инженеров и предпринимателей с целью создания передовых AI-решений для бизнеса.

Наша команда состоит из 50+ специалистов, включая ведущих исследователей в области машинного обучения, опытных разработчиков и бизнес-экспертов. За последние 3 года мы разработали и внедрили решения для более чем 200 компаний в различных отраслях.

Основные направления деятельности:
- Разработка кастомных AI-моделей для автоматизации бизнес-процессов
- Внедрение систем аналитики и прогнозирования
- Консалтинг по цифровой трансформации
- Разработка SaaS-платформ на базе AI

Наши клиенты включают как стартапы, так и крупные корпорации из сферы финансов, здравоохранения, ритейла и производства.`,
    marketCap: '$125M',
    yearsOnMarket: 3,
    rating: 4.8,
    industry: 'Технологии',
    country: 'США',
    city: 'Сан-Франциско',
    website: 'https://techstart.example.com',
    employees: 50,
    revenue: 5000000,
    foundingDate: '2021-03-15',
    currentOfferings: [
      {
        id: 1,
        title: 'Серия A - Раунд финансирования',
        totalShares: 400000,
        soldShares: 250000,
        pricePerShare: 5.0,
        totalAmount: 2000000,
        raisedAmount: 1250000,
        minInvestment: 100,
        description:
          'Привлечение средств для расширения команды разработки, выхода на новые рынки и развития технологической платформы.',
        risks: [
          'Волатильность криптовалютного рынка',
          'Регуляторные изменения в сфере ценных бумаг',
          'Конкуренция на рынке AI-решений',
          'Зависимость от ключевых сотрудников',
        ],
        useOfFunds: [
          '40% - Расширение команды разработки (20 новых инженеров)',
          '30% - Маркетинг и выход на новые рынки',
          '20% - Развитие технологической инфраструктуры',
          '10% - Операционные расходы',
        ],
      } as DetailedOffering,
    ],
  };

  const activeOffering = company.currentOfferings[0];

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 py-5 relative">
          <button
            onClick={() => navigate('/dashboard')}
            className="mb-4 flex items-center gap-2 text-white/70 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Назад к списку компаний
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <CompanySummaryCard company={company} />
            </div>

            <div className="lg:col-span-1">
              <OfferingSidebar offering={activeOffering} companyName={company.name} />
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </div>
  );
};

export default CompanyDetailPage;
