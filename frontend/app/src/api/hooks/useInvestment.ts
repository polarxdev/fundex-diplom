import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { investmentService } from '../services/investment.service';
import type { CreateOfferingRequest, InvestmentRequest } from '../types/investment';
import type { PaginationParams } from '../types';

export const useCreateOffering = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOfferingRequest) => investmentService.createOffering(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['investments', 'offerings'] });
    },
  });
};

export const useCompanyOfferings = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['investments', 'offerings', 'company', params],
    queryFn: () => investmentService.getCompanyOfferings(params),
    enabled: !!localStorage.getItem('fundex_token'),
  });
};

export const useAvailableOfferings = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['investments', 'offerings', 'available', params],
    queryFn: () => investmentService.getAvailableOfferings(params),
  });
};

export const useOffering = (id: string) => {
  return useQuery({
    queryKey: ['investments', 'offerings', id],
    queryFn: () => investmentService.getOfferingById(id),
    enabled: !!id,
  });
};

export const useUpdateOffering = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateOfferingRequest> }) =>
      investmentService.updateOffering(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['investments', 'offerings'] });
      queryClient.invalidateQueries({ queryKey: ['investments', 'offerings', variables.id] });
    },
  });
};

export const useDeleteOffering = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => investmentService.deleteOffering(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['investments', 'offerings'] });
    },
  });
};

export const useInvest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InvestmentRequest) => investmentService.invest(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['investments', 'portfolio'] });
      queryClient.invalidateQueries({ queryKey: ['investments', 'history'] });
      queryClient.invalidateQueries({ queryKey: ['investments', 'offerings'] });
    },
  });
};

export const useInvestorPortfolio = () => {
  return useQuery({
    queryKey: ['investments', 'portfolio'],
    queryFn: () => investmentService.getInvestorPortfolio(),
    enabled: !!localStorage.getItem('fundex_token'),
  });
};

export const useInvestorInvestments = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['investments', 'history', params],
    queryFn: () => investmentService.getInvestorInvestments(params),
    enabled: !!localStorage.getItem('fundex_token'),
  });
};
