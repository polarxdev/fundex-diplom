import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useNavigate } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import '@rainbow-me/rainbowkit/styles.css';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../context/AuthContext';

interface LoginModalProps {
  show: boolean;
  onHide: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ show, onHide }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { isConnected } = useAccount();
  const navigate = useNavigate();
  const auth = useAuth();
  const [role, setRole] = useState<UserRole>('guest');
  const [companyAction, setCompanyAction] = useState<'login' | 'register'>('login');

  useEffect(() => {
    if (isConnected && show && role === 'investor') {
      onHide();
      auth.connectWallet();
      setEmail('');
      setPassword('');
      navigate('/investor/profile');
    }
  }, [isConnected, show, auth.role]);

  const handleCompanyLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!email || !password) {
      setError('Заполните все поля');
      return;
    }

    setIsLoading(true);
    try {
      await auth.loginAsCompany({ email, password });
      onHide();
      setEmail('');
      setPassword('');
      navigate('/company/profile');
    } catch (err: any) {
      setError(err.message || 'Ошибка при входе в систему');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setRole('guest');
    setError(null);
    onHide();
    setEmail('');
    setPassword('');
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 p-4">
      {/* Overlay для закрытия по клику */}
      <div className="absolute inset-0" onClick={handleClose} />
      
      <div
        className="relative mx-auto max-w-md w-full bg-background-gradient rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()} // Не закрывать по клику внутри
      >
        {/* Radial overlay */}
        <div
          className="bg-radial-gradient absolute inset-0 pointer-events-none"
        />

        <div className="relative p-5">
          {/* Логотип и заголовок */}
          <div className="text-center mb-5">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span
                className="bg-primary-gradient shadow-[0_4px_15px_#667eea] flex items-center justify-center rounded-[0.75rem] text-white font-black w-12 h-12 text-2xl"
              >
                F
              </span>
              <h3
                className="bg-primary-gradient bg-clip-text font-bold mb-0 text-xl"
              >
                Fundex
              </h3>
            </div>
            <p className="text-white/50 mb-0">Choose your account</p>
          </div>

          {/* Выбор роли */}
          {role === 'guest' && (
            <div className="grid gap-3">
              <button
                onClick={() => setRole('investor')}
                className="bg-primary-gradient px-4 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
              >
                👤 Investor
              </button>
              <button
                onClick={() => setRole('company')}
                className="border-2 border-primary-blue/50 px-4 py-3 rounded-xl font-semibold border-2 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-primary-blue-opacity-20 hover:border-primary-blue"
              >
                🏢 Company
              </button>
            </div>
          )}

          {/* Investor: Connect Wallet */}
          {role === 'investor' && (
            <div>
              <button
                onClick={() => setRole('guest')}
                className="text-white/50 no-underline mb-3 p-0 text-sm hover:text-white transition-colors"
              >
                ← Back
              </button>
              <h5 className="mb-4 text-center text-white text-lg">Connect your wallet</h5>
              <div className="flex w-full justify-center">
                <ConnectButton />
              </div>
            </div>
          )}

          {/* Company: Login or Register */}
          {role === 'company' && (
            <div>
              <button
                onClick={() => {
                  setRole('guest');
                  setCompanyAction('login');
                }}
                className="text-white/50 no-underline mb-3 p-0 text-sm hover:text-white transition-colors"
              >
                ← Back
              </button>
              
              {/* Выбор действия: Вход или Регистрация */}
              {companyAction === 'login' && (
                <>
                  <div className="flex gap-2 mb-4">
                    <button
                      onClick={() => setCompanyAction('login')}
                      className="flex-1 bg-primary-gradient px-4 py-2 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300"
                    >
                      Вход
                    </button>
                    <button
                      onClick={() => setCompanyAction('register')}
                      className="flex-1 border-2 border-white-opacity-20 px-4 py-2 rounded-xl font-semibold text-white/70 hover:bg-white-opacity-10 transition-all duration-300"
                    >
                      Регистрация
                    </button>
                  </div>
                  <h5 className="mb-4 text-white text-lg">Вход для компании</h5>
                  {error && (
                    <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/50">
                      <p className="text-red-400 text-sm mb-0">{error}</p>
                    </div>
                  )}
                  <form onSubmit={handleCompanyLogin}>
                    <div className="mb-3">
                      <label className="block text-white/50 text-sm mb-1">Email</label>
                      <input
                        type="email"
                        className="w-full px-3 py-2 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-all"
                        placeholder="company@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError(null);
                        }}
                        disabled={isLoading}
                        required
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-white/50 text-sm mb-1">Password</label>
                      <input
                        type="password"
                        className="w-full px-3 py-2 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-all"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError(null);
                        }}
                        disabled={isLoading}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="shadow-[0_4px_15px_#667eea] bg-primary-gradient w-full py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? 'Вход...' : 'Войти'}
                    </button>
                  </form>
                </>
              )}

              {companyAction === 'register' && (
                <>
                  <div className="flex gap-2 mb-4">
                    <button
                      onClick={() => setCompanyAction('login')}
                      className="flex-1 border-2 border-white-opacity-20 px-4 py-2 rounded-xl font-semibold text-white/70 hover:bg-white-opacity-10 transition-all duration-300"
                    >
                      Вход
                    </button>
                    <button
                      onClick={() => setCompanyAction('register')}
                      className="flex-1 bg-primary-gradient px-4 py-2 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300"
                    >
                      Регистрация
                    </button>
                  </div>
                  <h5 className="mb-4 text-white text-lg">Регистрация компании</h5>
                  <p className="text-white/50 text-sm mb-4">
                    Для регистрации компании необходимо пройти процедуру KYC/AML верификации
                  </p>
                  <button
                    onClick={() => {
                      onHide();
                      navigate('/company/register');
                    }}
                    className="shadow-[0_4px_15px_#667eea] bg-primary-gradient w-full py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    Перейти к регистрации
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;