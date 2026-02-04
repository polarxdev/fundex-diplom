/**
 * API Configuration
 * Базовые настройки для подключения к бэкенду
 */

export const API_CONFIG = {
  // Базовый URL API - можно переопределить через переменную окружения
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  
  // Таймаут запросов (в миллисекундах)
  timeout: 30000,
  
  // Префикс для всех API эндпоинтов
  prefix: '/api',
} as const;

/**
 * Получить полный URL для эндпоинта
 */
export const getApiUrl = (endpoint: string): string => {
  // Убираем ведущий слэш, если есть
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
  
  // Если baseURL уже содержит /api, не добавляем его дважды
  const baseUrl = API_CONFIG.baseURL.endsWith('/api') 
    ? API_CONFIG.baseURL 
    : `${API_CONFIG.baseURL}${API_CONFIG.prefix}`;
  
  return `${baseUrl}/${cleanEndpoint}`;
};

/**
 * Проверка, доступен ли API
 */
export const isApiAvailable = (): boolean => {
  return !!API_CONFIG.baseURL;
};
