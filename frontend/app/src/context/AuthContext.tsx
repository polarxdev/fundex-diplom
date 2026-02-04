import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { VerificationStatus } from '../types/company';

export type UserRole = 'investor' | 'company' | 'guest' | 'admin';

interface AuthContextType {
  token: string | null;
  role: UserRole;
  isCompanyVerified: boolean;
  companyVerificationStatus: VerificationStatus;
  loginAsCompany: (credentials: { email: string; password: string }) => Promise<void>;
  registerCompany: (credentials: { email: string; password: string }) => Promise<void>;
  connectWallet: () => void;
  logout: () => void;
  setCompanyVerificationStatus: (status: VerificationStatus) => void;
  loginAsAdmin: () => void;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {

  const [token, setToken] = useState<string | null>(localStorage.getItem('fundex_token'));

  const [role, setRole] = useState<UserRole>(() => {
    const storedRole = localStorage.getItem('fundex_role');
    return (storedRole as UserRole) || 'guest';
  });
  
  const [companyVerificationStatus, setCompanyVerificationStatusState] = useState<VerificationStatus>(() => {
    const stored = localStorage.getItem('fundex_company_verification');
    return (stored as VerificationStatus) || 'pending';
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('fundex_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('fundex_company_verification', companyVerificationStatus);
  }, [companyVerificationStatus]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('fundex_token', token);
    } else {
      localStorage.removeItem('fundex_token');
    }
  }, [token]);

  const loginAsCompany = async (credentials: { email: string; password: string }) => {
    setIsLoading(true);
    setError(null);
    try {
      // Локальная имитация входа без запроса к бэкенду
      if (!credentials.email || !credentials.password) {
        throw new Error('Укажите email и пароль');
      }
      setToken('mock-company-token');
      setRole('company');
    } catch (err: any) {
      setError(err.message || 'Ошибка при входе в систему');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }

  const registerCompany = async (credentials: { email: string; password: string }) => {
    setIsLoading(true);
    setError(null);
    try {
      // Локальная имитация регистрации без бэкенда
      if (!credentials.email || !credentials.password) {
        throw new Error('Заполните email и пароль');
      }
      // После успешной регистрации автоматически "логиним"
      await loginAsCompany(credentials);
    } catch (err: any) {
      setError(err.message || 'Ошибка при регистрации');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }

  const connectWallet = () => {
    setRole('investor');
  }

  const loginAsAdmin = () => {
    setRole('admin');
  }

  const logout = () => {
    setRole('guest');
    setToken(null);
    setError(null);
    localStorage.removeItem('fundex_role');
    localStorage.removeItem('fundex_company_verification');
    localStorage.removeItem('fundex_token');
  }

  const setCompanyVerificationStatus = (status: VerificationStatus) => {
    setCompanyVerificationStatusState(status);
  }

  const isCompanyVerified = role === 'company' && companyVerificationStatus === 'approved';

  return (
    <AuthContext.Provider value={{
      token,
      role,
      isCompanyVerified,
      companyVerificationStatus,
      loginAsCompany,
      registerCompany,
      connectWallet,
      logout,
      setCompanyVerificationStatus,
      loginAsAdmin,
      isLoading,
      error
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};