import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { companyService } from '../services/company.service';
import type { Company, CompanyVerificationRequest } from '../types/company';
import type { PaginationParams } from '../types';

export const useCompanyProfile = () => {
  return useQuery({
    queryKey: ['company', 'profile'],
    queryFn: () => companyService.getProfile(),
    enabled: !!localStorage.getItem('fundex_token'),
  });
};

export const useUpdateCompanyProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Company>) => companyService.updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company', 'profile'] });
    },
  });
};

export const useSubmitVerification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CompanyVerificationRequest) => companyService.submitVerification(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company', 'verification'] });
      queryClient.invalidateQueries({ queryKey: ['company', 'profile'] });
    },
  });
};

export const useVerificationStatus = () => {
  return useQuery({
    queryKey: ['company', 'verification'],
    queryFn: () => companyService.getVerificationStatus(),
    enabled: !!localStorage.getItem('fundex_token'),
  });
};

export const useCompanyStatistics = () => {
  return useQuery({
    queryKey: ['company', 'statistics'],
    queryFn: () => companyService.getStatistics(),
    enabled: !!localStorage.getItem('fundex_token'),
  });
};

export const useCompanies = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['companies', params],
    queryFn: () => companyService.getAllCompanies(params),
  });
};

export const useCompany = (id: string) => {
  return useQuery({
    queryKey: ['companies', id],
    queryFn: () => companyService.getCompanyById(id),
    enabled: !!id,
  });
};
