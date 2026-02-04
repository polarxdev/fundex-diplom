import type { ShareOffering } from '../../types/company';

interface CompanyOfferingsListProps {
  offerings: ShareOffering[];
}

const getStatusBadge = (status: ShareOffering['status']) => {
  switch (status) {
    case 'active':
      return (
        <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-success-green-opacity-20 text-success-green">
          Активно
        </span>
      );
    case 'completed':
      return (
        <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-primary-blue-opacity-20 text-primary-blue">
          Завершено
        </span>
      );
    case 'preparation':
      return (
        <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-white-opacity-20 text-white/70">
          Подготовка
        </span>
      );
    default:
      return null;
  }
};

const getProgressPercentage = (offering: ShareOffering) =>
  (offering.raisedAmount / offering.totalAmount) * 100;

const CompanyOfferingsList: React.FC<CompanyOfferingsListProps> = ({ offerings }) => {
  if (!offerings.length) {
    return (
      <div className="text-center py-12 text-white/50">
        <div className="text-lg mb-2">Нет размещений</div>
        <div className="text-sm">Создайте первое размещение акций</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {offerings.map((offering) => {
        const progress = getProgressPercentage(offering);
        const remainingShares = offering.totalShares - offering.soldShares;
        const remainingAmount = offering.totalAmount - offering.raisedAmount;

        return (
          <div
            key={offering.id}
            className="border-2 border-white/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary-blue-opacity-50 bg-white-opacity-05 backdrop-blur-md"
          >
            <div className="flex justify-between items-start mb-4 flex-wrap gap-3">
              <div className="flex-1 min-w-0">
                <h5 className="font-bold text-white text-lg mb-1">{offering.title}</h5>
                <p className="text-white/50 text-sm mb-0 line-clamp-2">{offering.description}</p>
              </div>
              {getStatusBadge(offering.status)}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div>
                <div className="text-white/50 text-sm mb-1">Всего акций</div>
                <div className="font-bold text-white text-lg">
                  {offering.totalShares.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-white/50 text-sm mb-1">Продано акций</div>
                <div className="font-bold text-white text-lg">
                  {offering.soldShares.toLocaleString()}
                </div>
                <div className="text-white/40 text-xs mt-1">
                  Осталось: {remainingShares.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-white/50 text-sm mb-1">Цена за акцию</div>
                <div className="font-bold text-white text-lg">
                  ${offering.pricePerShare.toFixed(2)}
                </div>
              </div>
              <div>
                <div className="text-white/50 text-sm mb-1">Дата публикации</div>
                <div className="font-bold text-white text-lg text-sm">
                  {offering.publishDate}
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white/50 text-sm">Прогресс продажи</span>
                <span className="font-bold text-white text-sm">
                  ${offering.raisedAmount.toLocaleString()} / ${offering.totalAmount.toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-white-opacity-10 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-primary-gradient h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-white/40 text-xs">
                  {progress.toFixed(1)}% размещено
                </span>
                <span className="text-white/40 text-xs">
                  Осталось собрать: ${remainingAmount.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                className="flex-1 py-2 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl bg-primary-gradient"
              >
                Управлять
              </button>
              <button
                className="px-4 py-2 rounded-xl font-semibold border border-white-opacity-20 text-white transition-all duration-300 hover:bg-white-opacity-10"
              >
                Детали
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CompanyOfferingsList;
