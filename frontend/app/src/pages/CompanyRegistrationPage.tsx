import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import { useAuth } from '../context/AuthContext';

const CompanyRegistrationPage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const auth = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    if (!email) {
      newErrors.push('Email обязателен');
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.push('Некорректный email');
    }

    if (!password) {
      newErrors.push('Пароль обязателен');
    } else if (password.length < 8) {
      newErrors.push('Пароль должен содержать минимум 8 символов');
    }

    if (password !== confirmPassword) {
      newErrors.push('Пароли не совпадают');
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    setErrors([]);
    
    try {
      await auth.registerCompany({ email, password });
      // После успешной регистрации пользователь автоматически залогинен
      // Статус верификации остается 'pending' по умолчанию
      navigate('/company/profile');
    } catch (err: any) {
      setErrors([err.message || 'Ошибка при регистрации']);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-background text-white relative">
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-24 relative">
        <div className="bg-radial-gradient absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-md px-4 py-5 relative">
          <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
            <h2 className="font-bold mb-4 text-white text-2xl text-center">Регистрация компании</h2>
            <p className="text-white/50 text-sm mb-6 text-center">
              Создайте аккаунт компании. После регистрации вы сможете пройти верификацию в профиле.
            </p>

            {errors.length > 0 && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/50">
                <ul className="list-disc list-inside text-red-400 text-sm">
                  {errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2 font-medium">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                    placeholder="company@example.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/70 text-sm mb-2 font-medium">
                    Пароль <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                    placeholder="Минимум 8 символов"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/70 text-sm mb-2 font-medium">
                    Подтвердите пароль <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                    placeholder="Повторите пароль"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-6 bg-primary-gradient px-6 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-white/50 text-sm">
                Уже есть аккаунт?{' '}
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="text-primary-blue hover:text-primary-blue-opacity-80 font-medium transition-colors"
                >
                  Войти
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </div>
  );
};

export default CompanyRegistrationPage;
