interface CompanySummaryCardProps {
  company: {
    name: string;
    legalName: string;
    description: string;
    marketCap: string;
    yearsOnMarket: number;
    industry: string;
    employees: number;
    rating: number;
  };
}

const CompanySummaryCard: React.FC<CompanySummaryCardProps> = ({ company }) => (
  <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md mb-6">
    <div className="flex items-start justify-between mb-4">
      <div>
        <h1 className="font-bold text-white text-3xl mb-2">{company.name}</h1>
        <p className="text-white/50">{company.legalName}</p>
      </div>
      <div className="text-right">
        <div className="flex items-center gap-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < Math.floor(company.rating) ? 'text-success-green' : 'text-gray'}>
              ★
            </span>
          ))}
        </div>
        <span className="text-white/70 text-sm">{company.rating.toFixed(1)}</span>
      </div>
    </div>
    <p className="text-white/70 mb-4">{company.description}</p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-white-opacity-10">
      <div>
        <div className="text-white/50 text-xs mb-1">Капитализация</div>
        <div className="font-bold text-white">{company.marketCap}</div>
      </div>
      <div>
        <div className="text-white/50 text-xs mb-1">На рынке</div>
        <div className="font-bold text-white">{company.yearsOnMarket} лет</div>
      </div>
      <div>
        <div className="text-white/50 text-xs mb-1">Отрасль</div>
        <div className="font-bold text-white">{company.industry}</div>
      </div>
      <div>
        <div className="text-white/50 text-xs mb-1">Сотрудники</div>
        <div className="font-bold text-white">{company.employees}</div>
      </div>
    </div>
  </div>
);

export default CompanySummaryCard;
