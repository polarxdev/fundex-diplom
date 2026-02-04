import type { ShareOffering } from '../../types/company';

interface CompanyStatsProps {
  offerings: ShareOffering[];
}

const CompanyStats: React.FC<CompanyStatsProps> = ({ offerings }) => {
  const totalOfferings = offerings.length;
  const activeOfferings = offerings.filter((o) => o.status === 'active').length;
  const totalRaised = offerings.reduce((sum, o) => sum + o.raisedAmount, 0);
  const totalTarget = offerings.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalSoldShares = offerings.reduce((sum, o) => sum + o.soldShares, 0);
  const totalShares = offerings.reduce((sum, o) => sum + o.totalShares, 0);
  const averageProgress = totalTarget > 0 ? ((totalRaised / totalTarget) * 100).toFixed(1) : '0';

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
        <div className="text-white/50 text-sm mb-2">Всего размещений</div>
        <div className="font-bold text-white text-2xl mb-1">{totalOfferings}</div>
        <div className="text-white/50 text-sm">{activeOfferings} активных</div>
      </div>
      <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
        <div className="text-white/50 text-sm mb-2">Привлечено средств</div>
        <div className="font-bold text-white text-2xl mb-1">${totalRaised.toLocaleString()}</div>
        <div className="text-white/50 text-sm">из ${totalTarget.toLocaleString()}</div>
      </div>
      <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
        <div className="text-white/50 text-sm mb-2">Всего акций продано</div>
        <div className="font-bold text-white text-2xl mb-1">
          {totalSoldShares.toLocaleString()}
        </div>
        <div className="text-white/50 text-sm">из {totalShares.toLocaleString()}</div>
      </div>
      <div className="rounded-2xl p-5 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
        <div className="text-white/50 text-sm mb-2">Средний прогресс</div>
        <div className="font-bold text-white text-2xl mb-1">
          {averageProgress}%
        </div>
        <div className="text-white/50 text-sm">по всем размещениям</div>
      </div>
    </div>
  );
};

export default CompanyStats;
