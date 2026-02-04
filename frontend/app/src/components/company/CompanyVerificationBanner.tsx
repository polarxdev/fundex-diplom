import CompanyVerificationBadge from './CompanyVerificationBadge';
import type { VerificationStatus } from '../../types/company';

interface Props {
  status: VerificationStatus;
  isVerified: boolean;
  isVerifying: boolean;
  onToggleForm: () => void;
}

const CompanyVerificationBanner: React.FC<Props> = ({
  status,
  isVerified,
  isVerifying,
  onToggleForm,
}) => {
  if (isVerified) return null;

  return (
    <div className="mb-6 rounded-2xl p-6 border border-yellow-500/30 bg-yellow-500/10 backdrop-blur-md">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <CompanyVerificationBadge status={status} />
          <div>
            <h3 className="font-bold text-white text-xl mb-2">Требуется верификация</h3>
            <p className="text-white/70 text-sm mb-0">
              Для размещения акций и управления дивидендами пройдите KYC/AML.
            </p>
          </div>
        </div>
      </div>

      {status === 'verifying' && (
        <div className="mb-4 p-4 rounded-xl bg-primary-blue-opacity-20 border border-primary-blue-opacity-50">
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-blue"></div>
            <span className="text-white/70">Проверка документов... Это может занять несколько минут.</span>
          </div>
        </div>
      )}

      {status === 'rejected' && (
        <div className="mb-4 p-4 rounded-xl bg-red-500/20 border border-red-500/50">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            <span className="text-red-400">Верификация отклонена. Проверьте данные и попробуйте снова.</span>
          </div>
        </div>
      )}

      <button
        onClick={onToggleForm}
        className="bg-primary-gradient px-6 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
        disabled={isVerifying}
      >
        {isVerifying ? 'Проверка...' : 'Начать верификацию'}
      </button>
    </div>
  );
};

export default CompanyVerificationBanner;
