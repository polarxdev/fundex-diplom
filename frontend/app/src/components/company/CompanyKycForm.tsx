import { useState, useRef } from 'react';
import type { VerificationStatus } from '../../types/company';

interface Props {
  onStatusChange: (status: VerificationStatus) => void;
  onComplete?: () => void;
  disabled?: boolean;
}

type KycFormState = {
  companyName: string;
  registrationNumber: string;
  taxId: string;
  country: string;
  city: string;
  address: string;
  industry: string;
  description: string;
  email: string;
  phone: string;
  ceoName: string;
};

const initialForm: KycFormState = {
  companyName: '',
  registrationNumber: '',
  taxId: '',
  country: '',
  city: '',
  address: '',
  industry: '',
  description: '',
  email: '',
  phone: '',
  ceoName: '',
};

const CompanyKycForm: React.FC<Props> = ({ onStatusChange, onComplete, disabled }) => {
  const [formData, setFormData] = useState<KycFormState>(initialForm);
  const [documents, setDocuments] = useState<{ registration?: File; tax?: File; id?: File }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRefs = {
    registration: useRef<HTMLInputElement>(null),
    tax: useRef<HTMLInputElement>(null),
    id: useRef<HTMLInputElement>(null),
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleFileChange = (key: keyof typeof documents, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setDocuments((prev) => ({ ...prev, [key]: e.target.files![0] }));
    }
  };

  const validateForm = () => {
    if (!formData.companyName || !formData.registrationNumber || !formData.taxId || !formData.country || !formData.city) {
      return 'Заполните обязательные поля';
    }
    if (!formData.email || !formData.phone || !formData.ceoName) {
      return 'Укажите контакты и данные руководителя';
    }
    if (!documents.registration || !documents.tax || !documents.id) {
      return 'Загрузите обязательные документы';
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError(null);
    onStatusChange('verifying');

    // Имитация ответа KYC провайдера
    setTimeout(() => {
      onStatusChange('approved');
      setIsSubmitting(false);
      setFormData(initialForm);
      setDocuments({});
      Object.values(fileRefs).forEach((ref) => {
        if (ref.current) ref.current.value = '';
      });
      onComplete?.();
    }, 2000);
  };

  return (
    <div className="mb-6 rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
      <h3 className="font-bold mb-4 text-white text-xl">KYC/AML Верификация</h3>
      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/50 text-red-300 text-sm">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-white text-lg mb-4">Основная информация</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                placeholder="Название компании"
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                required
              />
              <input
                name="registrationNumber"
                value={formData.registrationNumber}
                onChange={handleInputChange}
                placeholder="Регистрационный номер"
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                required
              />
              <input
                name="taxId"
                value={formData.taxId}
                onChange={handleInputChange}
                placeholder="Налоговый ID"
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                required
              />
              <select
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                required
              >
                <option value="">Отрасль</option>
                <option value="tech">Технологии</option>
                <option value="finance">Финансы</option>
                <option value="healthcare">Здравоохранение</option>
                <option value="energy">Энергетика</option>
                <option value="retail">Розница</option>
              </select>
              <input
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                placeholder="Страна"
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                required
              />
              <input
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="Город"
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                required
              />
              <div className="md:col-span-2">
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Адрес"
                  className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Кратко опишите деятельность компании"
                  className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all resize-none"
                  required
                />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white text-lg mb-4">Контакты</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email компании"
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                required
              />
              <input
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Телефон"
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                required
              />
              <input
                name="ceoName"
                value={formData.ceoName}
                onChange={handleInputChange}
                placeholder="ФИО CEO"
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                required
              />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white text-lg mb-4">Документы</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { key: 'registration', label: 'Свидетельство о регистрации', required: true },
                { key: 'tax', label: 'Налоговое свидетельство', required: true },
                { key: 'id', label: 'Документ руководителя', required: true },
              ].map(({ key, label, required }) => (
                <div key={key}>
                  <input
                    ref={fileRefs[key as keyof typeof fileRefs]}
                    type="file"
                    onChange={(e) => handleFileChange(key as keyof typeof documents, e)}
                    className="hidden"
                    id={`kyc-${key}`}
                    required={required}
                  />
                  <label className="block text-white/70 text-sm mb-2 font-medium" htmlFor={`kyc-${key}`}>
                    {label} {required && <span className="text-red-400">*</span>}
                  </label>
                  <label
                    htmlFor={`kyc-${key}`}
                    className="block border-2 border-dashed border-white-opacity-20 rounded-xl p-4 bg-white/5 backdrop-blur-sm transition-all hover:border-primary-blue-opacity-50 cursor-pointer"
                  >
                    <div className="text-center">
                      {documents[key as keyof typeof documents] ? (
                        <span className="text-success-green text-sm">
                          {documents[key as keyof typeof documents]?.name}
                        </span>
                      ) : (
                        <span className="text-white/70 text-sm">Нажмите для загрузки</span>
                      )}
                    </div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || disabled}
              className="bg-primary-gradient px-6 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Отправка...' : 'Отправить на верификацию'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CompanyKycForm;
