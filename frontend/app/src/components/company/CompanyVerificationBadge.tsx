import type { VerificationStatus } from '../../types/company';

interface Props {
  status: VerificationStatus;
}

const CompanyVerificationBadge: React.FC<Props> = ({ status }) => {
  switch (status) {
    case 'pending':
      return (
        <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-yellow-500/20 text-yellow-400">
          Не верифицирована
        </span>
      );
    case 'verifying':
      return (
        <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-primary-blue-opacity-20 text-primary-blue">
          На проверке
        </span>
      );
    case 'approved':
      return (
        <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-success-green-opacity-20 text-success-green">
          Верифицирована
        </span>
      );
    case 'rejected':
      return (
        <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-red-500/20 text-red-400">
          Отклонена
        </span>
      );
    default:
      return null;
  }
};

export default CompanyVerificationBadge;
