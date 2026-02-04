import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import { useAuth } from '../context/AuthContext';
import CompanyStats from '../components/company/CompanyStats';
import CompanyOfferingsList from '../components/company/CompanyOfferingsList';
import CompanyVerificationBadge from '../components/company/CompanyVerificationBadge';
import CompanyVerificationBanner from '../components/company/CompanyVerificationBanner';
import CompanyKycForm from '../components/company/CompanyKycForm';
import type { ShareOffering, VerificationStatus } from '../types/company';

const CompanyProfilePage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showVerificationForm, setShowVerificationForm] = useState(false);
  const auth = useAuth();

  const isVerified = auth.isCompanyVerified;
  const verificationStatus = auth.companyVerificationStatus;

  const offerings: ShareOffering[] = isVerified
    ? [
        {
          id: 1,
          title: 'Серия A - Раунд финансирования',
          totalShares: 400000,
          soldShares: 250000,
          pricePerShare: 5.0,
          totalAmount: 2000000,
          raisedAmount: 1250000,
          status: 'active',
          publishDate: '15 Mar 2024',
          description: 'Привлечение средств для расширения команды разработки и выхода на новые рынки',
        },
        {
          id: 2,
          title: 'Серия B - Масштабирование бизнеса',
          totalShares: 500000,
          soldShares: 0,
          pricePerShare: 7.5,
          totalAmount: 3750000,
          raisedAmount: 0,
          status: 'preparation',
          publishDate: '01 Oct 2024',
          description: 'Финансирование для масштабирования операций и развития технологической платформы',
        },
      ]
    : [];

  const handleStatusChange = (status: VerificationStatus) => {
    auth.setCompanyVerificationStatus(status);
  };

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 py-5 relative">
          <div className="mb-6">
            <div className="flex justify-between items-start flex-wrap gap-4">
              <div>
                <h2 className="font-bold mb-1 text-white text-2xl md:text-3xl">Профиль компании</h2>
                <p className="text-white/50 mb-0">Управляйте размещениями акций и отслеживайте привлеченные инвестиции</p>
              </div>
              <CompanyVerificationBadge status={verificationStatus} />
            </div>
          </div>

          <CompanyVerificationBanner
            status={verificationStatus}
            isVerified={isVerified}
            isVerifying={verificationStatus === 'verifying'}
            onToggleForm={() => setShowVerificationForm((prev) => !prev)}
          />

          {!isVerified && showVerificationForm && verificationStatus !== 'verifying' && (
            <CompanyKycForm
              onStatusChange={handleStatusChange}
              onComplete={() => setShowVerificationForm(false)}
            />
          )}

          {/* Статистика - только для верифицированных */}
          {isVerified && (
            <>
              <CompanyStats offerings={offerings} />

              {/* Кнопка создания нового размещения */}
              <div className="mb-6 flex justify-end">
                <Link
                  to="/company/issue"
                  className="bg-primary-gradient px-6 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl inline-flex items-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Выложить акции
                </Link>
              </div>

              {/* Список размещений */}
              <div className="mb-4">
                <h4 className="font-bold mb-4 text-white text-xl">Выложенные пакеты акций</h4>
                <CompanyOfferingsList offerings={offerings} />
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

export default CompanyProfilePage;
