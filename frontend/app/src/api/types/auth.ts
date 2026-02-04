/**
 * Типы для аутентификации
 */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterCompanyRequest {
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface RegisterInvestorRequest {
  email: string;
  password: string;
  walletAddress: string;
}

export interface AuthResponse {
  token: string;
  refreshToken?: string;
  user: User;
}

export interface User {
  id: string;
  email: string;
  role: 'investor' | 'company' | 'admin';
  companyId?: string;
  walletAddress?: string;
  createdAt: string;
  updatedAt: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  token: string;
  refreshToken?: string;
}
