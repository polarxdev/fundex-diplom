import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '../services/auth.service';
import type {
  LoginRequest,
  RegisterCompanyRequest,
  RegisterInvestorRequest,
} from '../types/auth';

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
    },
  });
};

export const useRegisterCompany = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RegisterCompanyRequest) => authService.registerCompany(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
    },
  });
};

export const useRegisterInvestor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RegisterInvestorRequest) => authService.registerInvestor(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.clear();
    },
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: () => authService.getCurrentUser(),
    enabled: !!localStorage.getItem('fundex_token'),
    retry: false,
  });
};

export const useValidateToken = () => {
  return useQuery({
    queryKey: ['auth', 'validate'],
    queryFn: () => authService.validateToken(),
    enabled: !!localStorage.getItem('fundex_token'),
    retry: false,
  });
};
