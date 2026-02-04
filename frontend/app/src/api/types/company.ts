/**
 * Типы для компаний
 */

export interface Company {
  id: string;
  name: string;
  legalName: string;
  registrationNumber: string;
  taxId: string;
  country: string;
  city: string;
  address: string;
  website?: string;
  industry: string;
  description: string;
  foundingDate: string;
  employees: number;
  revenue: number;
  email: string;
  phone: string;
  verificationStatus: 'pending' | 'verifying' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface CEOInfo {
  name: string;
  email: string;
  phone: string;
}

export interface CompanyVerificationRequest {
  // Шаг 1: Основная информация компании
  companyName: string;
  legalName: string;
  registrationNumber: string;
  taxId: string;
  country: string;
  city: string;
  address: string;
  website?: string;
  industry: string;
  description: string;
  foundingDate: string;
  employees: string;
  revenue: string;
  email: string;
  phone: string;
  
  // Шаг 2: Информация о CEO
  ceoName: string;
  ceoEmail: string;
  ceoPhone: string;
  
  // Шаг 3: Документы (KYC/AML)
  documents: {
    registrationCertificate?: File;
    taxCertificate?: File;
    passport?: File;
    selfieWithPassport?: File;
    companyPhoto?: File;
  };
}

export interface CompanyVerificationResponse {
  company: Company;
  status: 'pending' | 'verifying' | 'approved' | 'rejected';
  message?: string;
}

export interface CompanyProfile {
  company: Company;
  ceoInfo?: CEOInfo;
  statistics?: CompanyStatistics;
}

export interface CompanyStatistics {
  totalOfferings: number;
  totalRaised: number;
  totalInvestors: number;
  activeOfferings: number;
}
