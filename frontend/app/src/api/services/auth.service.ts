/**
 * Auth Service
 * Сервис для работы с аутентификацией
 */

import { apiClient } from '../client';
import type {
  LoginRequest,
  RegisterCompanyRequest,
  RegisterInvestorRequest,
  AuthResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
} from '../types/auth';

export const authService = {
  /**
   * Вход в систему компании
   */
  async loginCompany(data: LoginRequest): Promise<{ token: string }> {
    try {
      const response = await apiClient.post<any>('/api/v1/auth/company/login', {
        email: data.email,
        password: data.password,
      });
      
      // Бэкенд возвращает строку вида "{ 'token':'...' }" или объект
      let token: string = '';
      
      if (typeof response.data === 'string') {
        // Пытаемся распарсить строку с одинарными кавычками
        try {
          const jsonString = response.data.replace(/'/g, '"');
          const parsed = JSON.parse(jsonString);
          token = parsed.token;
        } catch {
          // Если не получилось, извлекаем токен через regex
          const match = response.data.match(/token['"]?\s*:\s*['"]([^'"]+)['"]/);
          if (match) {
            token = match[1];
          } else {
            throw new Error('Не удалось извлечь токен из ответа сервера');
          }
        }
      } else if (response.data && typeof response.data === 'object') {
        // Если ответ уже объект
        if ('token' in response.data) {
          token = response.data.token;
        } else if ('body' in response.data && typeof response.data.body === 'string') {
          // Если токен в поле body (формат ApiResponse)
          try {
            const jsonString = response.data.body.replace(/'/g, '"');
            const parsed = JSON.parse(jsonString);
            token = parsed.token;
          } catch {
            const match = response.data.body.match(/token['"]?\s*:\s*['"]([^'"]+)['"]/);
            if (match) {
              token = match[1];
            }
          }
        }
      }
      
      if (!token) {
        throw new Error('Токен не найден в ответе сервера');
      }
      
      apiClient.setAuthToken(token);
      return { token };
    } catch (error: any) {
      // Если это уже наша ошибка, пробрасываем её дальше
      if (error.message && error.message.includes('токен')) {
        throw error;
      }
      // Иначе оборачиваем в понятное сообщение
      const message = error.message || error.error || 'Ошибка при входе в систему';
      throw new Error(message);
    }
  },

  /**
   * Регистрация компании
   */
  async registerCompany(data: RegisterCompanyRequest): Promise<any> {
    try {
      const response = await apiClient.post<any>('/api/v1/auth/company/register', {
        email: data.email,
        password: data.password,
      });
      return response.data!;
    } catch (error: any) {
      const message = error.message || error.error || 'Ошибка при регистрации компании';
      throw new Error(message);
    }
  },

  /**
   * Вход в систему (legacy, для совместимости)
   */
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    if (response.data) {
      apiClient.setAuthToken(response.data.token);
    }
    return response.data!;
  },

  /**
   * Регистрация инвестора
   */
  async registerInvestor(data: RegisterInvestorRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register/investor', data);
    if (response.data) {
      apiClient.setAuthToken(response.data.token);
    }
    return response.data!;
  },

  /**
   * Выход из системы
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      apiClient.setAuthToken(null);
    }
  },

  /**
   * Обновление токена
   */
  async refreshToken(data: RefreshTokenRequest): Promise<RefreshTokenResponse> {
    const response = await apiClient.post<RefreshTokenResponse>('/auth/refresh', data);
    if (response.data) {
      apiClient.setAuthToken(response.data.token);
    }
    return response.data!;
  },

  /**
   * Получить текущего пользователя
   */
  async getCurrentUser(): Promise<AuthResponse['user']> {
    const response = await apiClient.get<AuthResponse['user']>('/auth/me');
    return response.data!;
  },

  /**
   * Проверить валидность токена
   */
  async validateToken(): Promise<boolean> {
    try {
      await apiClient.get('/auth/validate');
      return true;
    } catch {
      return false;
    }
  },
};
