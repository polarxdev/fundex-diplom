import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import { useAuth } from '../context/AuthContext';
import IssueGuard from '../components/company/IssueGuard';
import IssueForm from '../components/company/IssueForm';

const CompanyIssuePage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();

  const isAllowed = auth.role === 'company' && auth.isCompanyVerified;

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-4xl px-4 py-5 relative">
          {!isAllowed ? (
            <IssueGuard onNavigateToVerification={() => navigate('/company/profile')} />
          ) : (
            <>
              <div className="mb-6">
                <h2 className="font-bold mb-1 text-white text-2xl md:text-3xl">Выложить акции для инвестиций</h2>
                <p className="text-white/50 mb-0">Создайте новое предложение для привлечения инвестиций</p>
              </div>
              <IssueForm />
            </>
          )}
        </div>
      </div>
      <Footer />
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </div>
  );
};

export default CompanyIssuePage;