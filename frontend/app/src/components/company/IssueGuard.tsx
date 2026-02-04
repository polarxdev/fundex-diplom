interface IssueGuardProps {
  onNavigateToVerification: () => void;
}

const IssueGuard: React.FC<IssueGuardProps> = ({ onNavigateToVerification }) => (
  <div className="rounded-2xl p-6 border border-yellow-500/30 bg-yellow-500/10 backdrop-blur-md text-center">
    <h2 className="font-bold mb-4 text-white text-2xl">Требуется верификация</h2>
    <p className="text-white/70 mb-6">
      Для размещения акций необходимо пройти процедуру KYC/AML верификации.
    </p>
    <button
      onClick={onNavigateToVerification}
      className="bg-primary-gradient px-6 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
    >
      Перейти к верификации
    </button>
  </div>
);

export default IssueGuard;
