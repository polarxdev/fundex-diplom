import type { ApiError } from '../api/types';

export const handleApiError = (error: unknown): string => {
  if (error instanceof Error) {
    if ('status' in error && 'message' in error) {
      const apiError = error as ApiError;
      
      if (apiError.status === 401) {
        return 'Необходима авторизация. Пожалуйста, войдите в систему.';
      }
      
      if (apiError.status === 403) {
        return 'У вас нет доступа к этому ресурсу.';
      }
      
      if (apiError.status === 404) {
        return 'Запрашиваемый ресурс не найден.';
      }
      
      if (apiError.status === 422 && apiError.errors) {
        const errorMessages = Object.values(apiError.errors).flat();
        return errorMessages.join(', ');
      }
      
      if (apiError.status === 500) {
        return 'Внутренняя ошибка сервера. Попробуйте позже.';
      }
      
      return apiError.message || 'Произошла ошибка при выполнении запроса.';
    }
    
    return error.message;
  }
  
  return 'Произошла неизвестная ошибка.';
};

export const isNetworkError = (error: unknown): boolean => {
  if (error instanceof Error) {
    return (
      error.message.includes('fetch') ||
      error.message.includes('network') ||
      error.message.includes('timeout') ||
      error.message.includes('Failed to fetch')
    );
  }
  return false;
};

export const isAuthError = (error: unknown): boolean => {
  if (error instanceof Error && 'status' in error) {
    const apiError = error as ApiError;
    return apiError.status === 401 || apiError.status === 403;
  }
  return false;
};
