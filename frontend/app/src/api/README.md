# API Documentation

Документация по использованию API модуля в проекте Fundex.

## Структура

```
src/api/
├── client.ts              # Базовый API клиент
├── services/              # Сервисы для работы с различными сущностями
│   ├── auth.service.ts
│   ├── company.service.ts
│   ├── investment.service.ts
│   └── dividend.service.ts
├── hooks/                # React Query хуки
│   ├── useAuth.ts
│   ├── useCompany.ts
│   ├── useInvestment.ts
│   └── useDividend.ts
├── types/                 # TypeScript типы
│   ├── index.ts
│   ├── auth.ts
│   ├── company.ts
│   ├── investment.ts
│   └── dividend.ts
└── index.ts              # Главный экспорт
```

## Настройка

### 1. Переменные окружения

Создайте файл `.env` в корне проекта `app/`:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_WALLETCONNECT_PROJECT_ID=your_project_id
```

### 2. Конфигурация API

Базовый URL API настраивается в `src/config/api.ts`. По умолчанию используется `http://localhost:8000/api`, но можно переопределить через переменную окружения `VITE_API_BASE_URL`.

## Использование

### Базовый API клиент

```typescript
import { apiClient } from '@/api';

// GET запрос
const response = await apiClient.get('/companies');
console.log(response.data);

// POST запрос
const result = await apiClient.post('/auth/login', {
  email: 'user@example.com',
  password: 'password123'
});

// С файлами (FormData)
const formData = new FormData();
formData.append('file', file);
const upload = await apiClient.post('/upload', formData);
```

### Использование сервисов

```typescript
import { authService, companyService } from '@/api';

// Регистрация компании
const authResponse = await authService.registerCompany({
  email: 'company@example.com',
  password: 'password123'
});

// Получение профиля компании
const profile = await companyService.getProfile();
```

### Использование React Query хуков

```typescript
import { useLogin, useCompanyProfile, useCreateOffering } from '@/api';

function MyComponent() {
  // Мутация для логина
  const loginMutation = useLogin();
  
  // Запрос профиля компании
  const { data: profile, isLoading } = useCompanyProfile();
  
  // Мутация для создания размещения
  const createOffering = useCreateOffering();
  
  const handleLogin = async () => {
    try {
      await loginMutation.mutateAsync({
        email: 'user@example.com',
        password: 'password123'
      });
      // Успешный логин
    } catch (error) {
      // Обработка ошибки
      console.error('Login failed:', error);
    }
  };
  
  return (
    <div>
      {isLoading ? 'Loading...' : <div>{profile?.company.name}</div>}
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
```

## Примеры использования

### Аутентификация

```typescript
import { useLogin, useRegisterCompany, useCurrentUser } from '@/api';

// Логин
const loginMutation = useLogin();
await loginMutation.mutateAsync({ email, password });

// Регистрация компании
const registerMutation = useRegisterCompany();
await registerMutation.mutateAsync({ email, password });

// Получение текущего пользователя
const { data: user } = useCurrentUser();
```

### Работа с компаниями

```typescript
import { useCompanyProfile, useSubmitVerification, useVerificationStatus } from '@/api';

// Получение профиля
const { data: profile } = useCompanyProfile();

// Отправка верификации
const submitVerification = useSubmitVerification();
await submitVerification.mutateAsync({
  companyName: '...',
  // ... другие поля
  documents: {
    registrationCertificate: file,
    // ... другие документы
  }
});

// Статус верификации
const { data: status } = useVerificationStatus();
```

### Работа с инвестициями

```typescript
import { useCreateOffering, useInvest, useInvestorPortfolio } from '@/api';

// Создание размещения (компания)
const createOffering = useCreateOffering();
await createOffering.mutateAsync({
  title: 'Новое размещение',
  totalShares: 1000,
  pricePerShare: 10,
  minInvestment: 100,
  document: file
});

// Инвестирование (инвестор)
const investMutation = useInvest();
await investMutation.mutateAsync({
  offeringId: '123',
  amount: 1000,
  sharesCount: 100
});

// Портфолио инвестора
const { data: portfolio } = useInvestorPortfolio();
```

### Работа с дивидендами

```typescript
import { useCreateDividendReport, useInvestorDividends } from '@/api';

// Создание отчета (компания)
const createReport = useCreateDividendReport();
await createReport.mutateAsync({
  month: 'Сентябрь',
  year: 2024,
  revenue: 100000,
  expenses: 50000,
  profit: 50000,
  reportFile: file
});

// Дивиденды инвестора
const { data: dividends } = useInvestorDividends();
```

## Обработка ошибок

```typescript
import { handleApiError } from '@/utils/errorHandler';

try {
  await someApiCall();
} catch (error) {
  const errorMessage = handleApiError(error);
  console.error(errorMessage);
  // Показать пользователю понятное сообщение об ошибке
}
```

## Авторизация

API клиент автоматически добавляет токен авторизации из `localStorage` (ключ `fundex_token`) в заголовки запросов. Токен сохраняется автоматически при успешном логине/регистрации.

При получении ошибки 401 (Unauthorized) токен автоматически удаляется и отправляется событие `auth:unauthorized`, которое можно обработать для редиректа на страницу логина.

## Типы

Все типы экспортируются из `@/api/types`:

```typescript
import type { Company, ShareOffering, Investment, DividendReport } from '@/api/types';
```

## Дополнительная информация

- Все запросы имеют таймаут 30 секунд
- Автоматическая обработка JSON и FormData
- Автоматическое добавление токена авторизации
- Обработка ошибок с понятными сообщениями
- Интеграция с React Query для кеширования и синхронизации данных
