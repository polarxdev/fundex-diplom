/**
 * Общие типы для API запросов и ответов
 */

// Базовый ответ API
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
}

// Пагинация
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Ошибка API
export interface ApiError {
  message: string;
  status?: number;
  errors?: Record<string, string[]>;
}

// Метаданные запроса
export interface RequestMetadata {
  timestamp?: string;
  requestId?: string;
}
