/**
 * Dividend Service
 * Сервис для работы с дивидендами
 */

import { apiClient } from '../client';
import type {
  DividendReport,
  CreateDividendReportRequest,
  DividendDistribution,
  InvestorDividend,
  DividendHistory,
} from '../types/dividend';
import type { PaginatedResponse, PaginationParams } from '../types';

export const dividendService = {
  /**
   * Создать отчет о дивидендах (для компании)
   */
  async createReport(data: CreateDividendReportRequest): Promise<DividendReport> {
    const formData = new FormData();
    
    Object.entries(data).forEach(([key, value]) => {
      if (key !== 'reportFile' && value !== undefined) {
        formData.append(key, String(value));
      }
    });

    if (data.reportFile) {
      formData.append('reportFile', data.reportFile);
    }

    const response = await apiClient.post<DividendReport>('/dividends/reports', formData);
    return response.data!;
  },

  /**
   * Получить список отчетов компании
   */
  async getCompanyReports(params?: PaginationParams): Promise<PaginatedResponse<DividendReport>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', String(params.page));
    if (params?.limit) queryParams.append('limit', String(params.limit));

    const endpoint = `/dividends/reports/company${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await apiClient.get<PaginatedResponse<DividendReport>>(endpoint);
    return response.data!;
  },

  /**
   * Получить отчет по ID
   */
  async getReportById(id: string): Promise<DividendHistory> {
    const response = await apiClient.get<DividendHistory>(`/dividends/reports/${id}`);
    return response.data!;
  },

  /**
   * Получить историю распределения дивидендов компании
   */
  async getCompanyDistributions(params?: PaginationParams): Promise<PaginatedResponse<DividendDistribution>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', String(params.page));
    if (params?.limit) queryParams.append('limit', String(params.limit));

    const endpoint = `/dividends/distributions/company${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await apiClient.get<PaginatedResponse<DividendDistribution>>(endpoint);
    return response.data!;
  },

  /**
   * Получить дивиденды инвестора
   */
  async getInvestorDividends(params?: PaginationParams): Promise<PaginatedResponse<InvestorDividend>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', String(params.page));
    if (params?.limit) queryParams.append('limit', String(params.limit));

    const endpoint = `/dividends/investor${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await apiClient.get<PaginatedResponse<InvestorDividend>>(endpoint);
    return response.data!;
  },

  /**
   * Получить общую статистику дивидендов инвестора
   */
  async getInvestorDividendStats(): Promise<{
    totalReceived: number;
    pendingAmount: number;
    companiesCount: number;
  }> {
    const response = await apiClient.get('/dividends/investor/stats');
    return response.data!;
  },
};
