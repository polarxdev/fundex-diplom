/**
 * Примеры использования API
 * Этот файл содержит примеры кода для различных сценариев использования API
 */

import { 
  authService, 
  companyService, 
  investmentService, 
  dividendService 
} from './services';
import {
  useLogin,
  useCompanyProfile,
  useCreateOffering,
  useInvest,
} from './hooks';

// ============================================
// Пример 1: Использование сервисов напрямую
// ============================================

export async function exampleDirectServiceUsage() {
  try {
    // Регистрация компании
    const authResponse = await authService.registerCompany({
      email: 'company@example.com',
      password: 'password123',
    });
    
    console.log('Token:', authResponse.token);
    console.log('User:', authResponse.user);
    
    // Получение профиля компании
    const profile = await companyService.getProfile();
    console.log('Company profile:', profile);
    
    // Создание размещения
    const offering = await investmentService.createOffering({
      title: 'Новое размещение акций',
      description: 'Описание размещения',
      totalShares: 1000,
      pricePerShare: 10,
      minInvestment: 100,
    });
    
    console.log('Created offering:', offering);
  } catch (error) {
    console.error('Error:', error);
  }
}

// ============================================
// Пример 2: Использование React Query хуков
// ============================================

export function ExampleReactQueryHooks() {
  // Логин
  const loginMutation = useLogin();
  
  // Профиль компании
  const { data: profile, isLoading, error } = useCompanyProfile();
  
  // Создание размещения
  const createOfferingMutation = useCreateOffering();
  
  const handleLogin = async () => {
    try {
      await loginMutation.mutateAsync({
        email: 'company@example.com',
        password: 'password123',
      });
      console.log('Login successful');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };
  
  const handleCreateOffering = async () => {
    try {
      await createOfferingMutation.mutateAsync({
        title: 'Новое размещение',
        description: 'Описание',
        totalShares: 1000,
        pricePerShare: 10,
        minInvestment: 100,
      });
      console.log('Offering created');
    } catch (error) {
      console.error('Failed to create offering:', error);
    }
  };
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {String(error)}</div>;
  
  return (
    <div>
      <h1>Company Profile</h1>
      <p>Name: {profile?.company.name}</p>
      <button onClick={handleLogin}>Login</button>
      <button onClick={handleCreateOffering}>Create Offering</button>
    </div>
  );
}

// ============================================
// Пример 3: Загрузка файлов
// ============================================

export async function exampleFileUpload() {
  try {
    // Верификация компании с документами
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = fileInput?.files?.[0];
    
    if (!file) {
      throw new Error('No file selected');
    }
    
    const verificationResponse = await companyService.submitVerification({
      companyName: 'My Company',
      legalName: 'My Company LLC',
      registrationNumber: '123456',
      taxId: 'TAX123',
      country: 'Russia',
      city: 'Moscow',
      address: '123 Main St',
      industry: 'Technology',
      description: 'Tech company',
      foundingDate: '2020-01-01',
      employees: '50',
      revenue: '1000000',
      email: 'company@example.com',
      phone: '+1234567890',
      ceoName: 'John Doe',
      ceoEmail: 'ceo@example.com',
      ceoPhone: '+1234567890',
      documents: {
        registrationCertificate: file,
        passport: file,
      },
    });
    
    console.log('Verification submitted:', verificationResponse);
  } catch (error) {
    console.error('Verification failed:', error);
  }
}

// ============================================
// Пример 4: Обработка ошибок
// ============================================

import { handleApiError } from '../utils/errorHandler';

export async function exampleErrorHandling() {
  try {
    await authService.login({
      email: 'wrong@example.com',
      password: 'wrongpassword',
    });
  } catch (error) {
    const errorMessage = handleApiError(error);
    console.error('Login error:', errorMessage);
    // Показать пользователю
    alert(errorMessage);
  }
}

// ============================================
// Пример 5: Работа с пагинацией
// ============================================

import { useState } from 'react';
import { useAvailableOfferings } from './hooks/useInvestment';

export function ExamplePagination() {
  const [page, setPage] = useState(1);
  const limit = 10;
  
  const { data, isLoading } = useAvailableOfferings({
    page,
    limit,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
  
  if (isLoading) return <div>Loading...</div>;
  
  return (
    <div>
      <h1>Available Offerings</h1>
      <ul>
        {data?.items.map((offering) => (
          <li key={offering.id}>{offering.title}</li>
        ))}
      </ul>
      <div>
        <button 
          disabled={page === 1} 
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>
        <span>Page {page} of {data?.totalPages}</span>
        <button 
          disabled={page === data?.totalPages} 
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

// ============================================
// Пример 6: Инвестирование
// ============================================

import { useInvest, useInvestorPortfolio } from './hooks/useInvestment';

export function ExampleInvestment() {
  const investMutation = useInvest();
  const { data: portfolio } = useInvestorPortfolio();
  
  const handleInvest = async (offeringId: string, amount: number) => {
    try {
      // Рассчитать количество акций
      const offering = await investmentService.getOfferingById(offeringId);
      const sharesCount = Math.floor(amount / offering.pricePerShare);
      
      await investMutation.mutateAsync({
        offeringId,
        amount,
        sharesCount,
      });
      
      console.log('Investment successful');
    } catch (error) {
      console.error('Investment failed:', error);
    }
  };
  
  return (
    <div>
      <h1>My Portfolio</h1>
      <p>Total Investments: ${portfolio?.totalInvestments}</p>
      <p>Total Shares: {portfolio?.totalShares}</p>
      <button onClick={() => handleInvest('123', 1000)}>
        Invest $1000
      </button>
    </div>
  );
}
