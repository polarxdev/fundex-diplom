/**
 * Investment Service
 * Сервис для работы с инвестициями и размещениями акций
 */

import { apiClient } from '../client';
import type {
  ShareOffering,
  CreateOfferingRequest,
  InvestmentRequest,
  Investment,
  InvestorPortfolio,
} from '../types/investment';
import type { PaginatedResponse, PaginationParams } from '../types';

export const investmentService = {
  /**
   * Создать новое размещение акций (для компании)
   */
  async createOffering(data: CreateOfferingRequest): Promise<ShareOffering> {
    const formData = new FormData();
    
    Object.entries(data).forEach(([key, value]) => {
      if (key !== 'document' && value !== undefined) {
        formData.append(key, String(value));
      }
    });

    if (data.document) {
      formData.append('document', data.document);
    }

    const response = await apiClient.post<ShareOffering>('/investments/offerings', formData);
    return response.data!;
  },

  /**
   * Получить список размещений текущей компании
   */
  async getCompanyOfferings(params?: PaginationParams): Promise<PaginatedResponse<ShareOffering>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', String(params.page));
    if (params?.limit) queryParams.append('limit', String(params.limit));

    const endpoint = `/investments/offerings/company${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await apiClient.get<PaginatedResponse<ShareOffering>>(endpoint);
    return response.data!;
  },

  /**
   * Получить список всех доступных размещений (для инвесторов)
   */
  async getAvailableOfferings(params?: PaginationParams): Promise<PaginatedResponse<ShareOffering>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', String(params.page));
    if (params?.limit) queryParams.append('limit', String(params.limit));
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy);

    const endpoint = `/investments/offerings${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await apiClient.get<PaginatedResponse<ShareOffering>>(endpoint);
    return response.data!;
  },

  /**
   * Получить размещение по ID
   */
  async getOfferingById(id: string): Promise<ShareOffering> {
    const response = await apiClient.get<ShareOffering>(`/investments/offerings/${id}`);
    return response.data!;
  },

  /**
   * Обновить размещение
   */
  async updateOffering(id: string, data: Partial<CreateOfferingRequest>): Promise<ShareOffering> {
    const response = await apiClient.patch<ShareOffering>(`/investments/offerings/${id}`, data);
    return response.data!;
  },

  /**
   * Удалить размещение
   */
  async deleteOffering(id: string): Promise<void> {
    await apiClient.delete(`/investments/offerings/${id}`);
  },

  /**
   * Инвестировать в размещение (для инвесторов)
   */
  async invest(data: InvestmentRequest): Promise<Investment> {
    const response = await apiClient.post<Investment>('/investments', data);
    return response.data!;
  },

  /**
   * Получить портфолио инвестора
   */
  async getInvestorPortfolio(): Promise<InvestorPortfolio> {
    const response = await apiClient.get<InvestorPortfolio>('/investments/portfolio');
    return response.data!;
  },

  /**
   * Получить историю инвестиций инвестора
   */
  async getInvestorInvestments(params?: PaginationParams): Promise<PaginatedResponse<Investment>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', String(params.page));
    if (params?.limit) queryParams.append('limit', String(params.limit));

    const endpoint = `/investments/history${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await apiClient.get<PaginatedResponse<Investment>>(endpoint);
    return response.data!;
  },
};
