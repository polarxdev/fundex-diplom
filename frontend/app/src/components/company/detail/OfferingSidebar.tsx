import type { ShareOffering } from '../../../types/company';
import { useAuth } from '../../../context/AuthContext';
import LoginModal from '../../LoginModal';
import { useState } from 'react';
import InvestmentModal from '../../InvestmentModal';

interface OfferingSidebarProps {
  offering: ShareOffering & {
    minInvestment?: number;
    useOfFunds?: string[];
  };
  companyName: string;
}

const OfferingSidebar: React.FC<OfferingSidebarProps> = ({ offering, companyName }) => {
  const auth = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showInvestmentModal, setShowInvestmentModal] = useState(false);

  const progress = (offering.raisedAmount / offering.totalAmount) * 100;

  return (
    <>
      <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md sticky top-28">
        <h3 className="font-bold text-white text-xl mb-4">{offering.title}</h3>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/50 text-sm">Прогресс</span>
            <span className="font-bold text-white text-sm">
              ${offering.raisedAmount.toLocaleString()} / ${offering.totalAmount.toLocaleString()}
            </span>
          </div>
          <div className="w-full bg-white-opacity-10 rounded-full h-3 mb-2">
            <div
              className="bg-primary-gradient h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-white/50 text-xs">
            {progress.toFixed(1)}% размещено • Осталось: ${(offering.totalAmount - offering.raisedAmount).toLocaleString()}
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-white/50 text-sm">Цена за акцию</span>
            <span className="font-bold text-white">${offering.pricePerShare.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/50 text-sm">Всего акций</span>
            <span className="font-bold text-white">{offering.totalShares.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/50 text-sm">Продано</span>
            <span className="font-bold text-white">{offering.soldShares.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-white-opacity-10">
            <span className="text-white/50 text-sm">Мин. инвестиция</span>
            <span className="font-bold text-white">${offering.minInvestment ?? 0} USDT</span>
          </div>
        </div>

        {auth.role === 'investor' && (
          <button
            onClick={() => setShowInvestmentModal(true)}
            className="w-full bg-primary-gradient py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
          >
            Инвестировать
          </button>
        )}
        {auth.role === 'company' && (
          <div className="w-full py-3 rounded-xl font-semibold border border-white-opacity-20 text-white/50 text-center">
            Только для инвесторов
          </div>
        )}
        {auth.role === 'guest' && (
          <button
            onClick={() => setShowLoginModal(true)}
            className="w-full bg-primary-gradient py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
          >
            Войти для инвестирования
          </button>
        )}
      </div>

      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
      <InvestmentModal
        show={showInvestmentModal}
        onHide={() => setShowInvestmentModal(false)}
        offering={offering}
        companyName={companyName}
      />
    </>
  );
};

export default OfferingSidebar;
