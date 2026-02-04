import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dividendService } from '../services/dividend.service';
import type { CreateDividendReportRequest } from '../types/dividend';
import type { PaginationParams } from '../types';

export const useCreateDividendReport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateDividendReportRequest) => dividendService.createReport(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dividends', 'reports'] });
      queryClient.invalidateQueries({ queryKey: ['dividends', 'distributions'] });
    },
  });
};

export const useCompanyReports = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['dividends', 'reports', 'company', params],
    queryFn: () => dividendService.getCompanyReports(params),
    enabled: !!localStorage.getItem('fundex_token'),
  });
};

export const useDividendReport = (id: string) => {
  return useQuery({
    queryKey: ['dividends', 'reports', id],
    queryFn: () => dividendService.getReportById(id),
    enabled: !!id,
  });
};

export const useCompanyDistributions = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['dividends', 'distributions', 'company', params],
    queryFn: () => dividendService.getCompanyDistributions(params),
    enabled: !!localStorage.getItem('fundex_token'),
  });
};

export const useInvestorDividends = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['dividends', 'investor', params],
    queryFn: () => dividendService.getInvestorDividends(params),
    enabled: !!localStorage.getItem('fundex_token'),
  });
};

export const useInvestorDividendStats = () => {
  return useQuery({
    queryKey: ['dividends', 'investor', 'stats'],
    queryFn: () => dividendService.getInvestorDividendStats(),
    enabled: !!localStorage.getItem('fundex_token'),
  });
};
