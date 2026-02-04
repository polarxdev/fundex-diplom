/**
 * Company Service
 * Сервис для работы с компаниями
 */

import { apiClient } from '../client';
import type {
  Company,
  CompanyVerificationRequest,
  CompanyVerificationResponse,
  CompanyProfile,
  CompanyStatistics,
} from '../types/company';
import type { PaginatedResponse, PaginationParams } from '../types';

export const companyService = {
  /**
   * Получить профиль текущей компании
   */
  async getProfile(): Promise<CompanyProfile> {
    const response = await apiClient.get<CompanyProfile>('/companies/profile');
    return response.data!;
  },

  /**
   * Обновить профиль компании
   */
  async updateProfile(data: Partial<Company>): Promise<Company> {
    const response = await apiClient.patch<Company>('/companies/profile', data);
    return response.data!;
  },

  /**
   * Отправить данные для верификации компании
   */
  async submitVerification(data: CompanyVerificationRequest): Promise<CompanyVerificationResponse> {
    const formData = new FormData();
    
    // Добавляем текстовые поля
    Object.entries(data).forEach(([key, value]) => {
      if (key !== 'documents' && value !== undefined) {
        formData.append(key, String(value));
      }
    });

    // Добавляем файлы
    if (data.documents) {
      Object.entries(data.documents).forEach(([key, file]) => {
        if (file) {
          formData.append(`documents.${key}`, file);
        }
      });
    }

    const response = await apiClient.post<CompanyVerificationResponse>(
      '/companies/verification',
      formData
    );
    return response.data!;
  },

  /**
   * Получить статус верификации
   */
  async getVerificationStatus(): Promise<CompanyVerificationResponse> {
    const response = await apiClient.get<CompanyVerificationResponse>('/companies/verification/status');
    return response.data!;
  },

  /**
   * Получить статистику компании
   */
  async getStatistics(): Promise<CompanyStatistics> {
    const response = await apiClient.get<CompanyStatistics>('/companies/statistics');
    return response.data!;
  },

  /**
   * Получить список всех компаний (для инвесторов)
   */
  async getAllCompanies(params?: PaginationParams): Promise<PaginatedResponse<Company>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', String(params.page));
    if (params?.limit) queryParams.append('limit', String(params.limit));
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);

    const endpoint = `/companies${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await apiClient.get<PaginatedResponse<Company>>(endpoint);
    return response.data!;
  },

  /**
   * Получить информацию о компании по ID
   */
  async getCompanyById(id: string): Promise<Company> {
    const response = await apiClient.get<Company>(`/companies/${id}`);
    return response.data!;
  },
};
