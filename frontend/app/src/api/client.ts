/**
 * API Client
 * Базовый клиент для выполнения HTTP запросов к бэкенду
 */

import { getApiUrl, API_CONFIG } from '../config/api';
import type { ApiResponse, ApiError } from './types';

class ApiClient {
  private baseURL: string;
  private timeout: number;

  constructor() {
    this.baseURL = API_CONFIG.baseURL;
    this.timeout = API_CONFIG.timeout;
  }

  /**
   * Получить токен авторизации из localStorage
   */
  private getAuthToken(): string | null {
    return localStorage.getItem('fundex_token');
  }

  /**
   * Сохранить токен авторизации
   */
  setAuthToken(token: string | null): void {
    if (token) {
      localStorage.setItem('fundex_token', token);
    } else {
      localStorage.removeItem('fundex_token');
    }
  }

  /**
   * Создать полный URL для запроса
   */
  private getFullUrl(endpoint: string): string {
    if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
      return endpoint;
    }
    return getApiUrl(endpoint);
  }

  /**
   * Создать заголовки запроса
   */
  private getHeaders(customHeaders?: HeadersInit): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...customHeaders,
    };

    const token = this.getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  /**
   * Обработать ответ от сервера
   */
  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const contentType = response.headers.get('content-type');
    const isJson = contentType?.includes('application/json');

    let data: any;
    try {
      data = isJson ? await response.json() : await response.text();
    } catch (error) {
      throw new Error('Failed to parse response');
    }

    if (!response.ok) {
      const error: ApiError = {
        message: data?.message || data?.error || `HTTP ${response.status}: ${response.statusText}`,
        status: response.status,
        errors: data?.errors,
      };

      // Если токен истек или невалиден
      if (response.status === 401) {
        this.setAuthToken(null);
        // Можно добавить редирект на страницу логина
        window.dispatchEvent(new CustomEvent('auth:unauthorized'));
      }

      throw error;
    }

    return {
      success: true,
      data: isJson ? (data.data ?? data) : data,
      message: data.message,
    };
  }

  /**
   * Выполнить запрос с таймаутом
   */
  private async fetchWithTimeout(
    url: string,
    options: RequestInit
  ): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response;
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      throw error;
    }
  }

  /**
   * GET запрос
   */
  async get<T = any>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    const url = this.getFullUrl(endpoint);
    const response = await this.fetchWithTimeout(url, {
      method: 'GET',
      headers: this.getHeaders(options?.headers),
      ...options,
    });

    return this.handleResponse<T>(response);
  }

  /**
   * POST запрос
   */
  async post<T = any>(
    endpoint: string,
    data?: any,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    const url = this.getFullUrl(endpoint);
    
    // Если передается FormData, не устанавливаем Content-Type
    const isFormData = data instanceof FormData;
    const headers = isFormData 
      ? { ...this.getHeaders(), 'Content-Type': undefined }
      : this.getHeaders(options?.headers);

    const response = await this.fetchWithTimeout(url, {
      method: 'POST',
      headers,
      body: isFormData ? data : JSON.stringify(data),
      ...options,
    });

    return this.handleResponse<T>(response);
  }

  /**
   * PUT запрос
   */
  async put<T = any>(
    endpoint: string,
    data?: any,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    const url = this.getFullUrl(endpoint);
    
    const isFormData = data instanceof FormData;
    const headers = isFormData 
      ? { ...this.getHeaders(), 'Content-Type': undefined }
      : this.getHeaders(options?.headers);

    const response = await this.fetchWithTimeout(url, {
      method: 'PUT',
      headers,
      body: isFormData ? data : JSON.stringify(data),
      ...options,
    });

    return this.handleResponse<T>(response);
  }

  /**
   * PATCH запрос
   */
  async patch<T = any>(
    endpoint: string,
    data?: any,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    const url = this.getFullUrl(endpoint);
    
    const isFormData = data instanceof FormData;
    const headers = isFormData 
      ? { ...this.getHeaders(), 'Content-Type': undefined }
      : this.getHeaders(options?.headers);

    const response = await this.fetchWithTimeout(url, {
      method: 'PATCH',
      headers,
      body: isFormData ? data : JSON.stringify(data),
      ...options,
    });

    return this.handleResponse<T>(response);
  }

  /**
   * DELETE запрос
   */
  async delete<T = any>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    const url = this.getFullUrl(endpoint);
    const response = await this.fetchWithTimeout(url, {
      method: 'DELETE',
      headers: this.getHeaders(options?.headers),
      ...options,
    });

    return this.handleResponse<T>(response);
  }
}

// Экспортируем singleton экземпляр
export const apiClient = new ApiClient();

// Экспортируем класс для тестирования
export default ApiClient;
