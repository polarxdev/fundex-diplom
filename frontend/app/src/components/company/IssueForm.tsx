import { useRef, useState } from 'react';

interface IssueFormProps {
  onPublished?: () => void;
}

const IssueForm: React.FC<IssueFormProps> = ({ onPublished }) => {
  const [shareName, setShareName] = useState('');
  const [shareCount, setShareCount] = useState('');
  const [pricePerShare, setPricePerShare] = useState('');
  const [description, setDescription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setUploadedFiles((prev) => [...prev, ...files]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Акции успешно опубликованы!');
    setShareName('');
    setShareCount('');
    setPricePerShare('');
    setDescription('');
    setUploadedFiles([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onPublished?.();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md">
        <div className="space-y-5">
          <div>
            <label className="block text-white/70 text-sm mb-2 font-medium">
              Название акций <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={shareName}
              onChange={(e) => setShareName(e.target.value)}
              className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-all"
              placeholder="Например, Серия A - Раунд финансирования"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-white/70 text-sm mb-2 font-medium">
                Количество акций <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                value={shareCount}
                onChange={(e) => setShareCount(e.target.value)}
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-all"
                placeholder="100000"
                min="1"
                required
              />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2 font-medium">
                Цена за 1 акцию (USD) <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                value={pricePerShare}
                onChange={(e) => setPricePerShare(e.target.value)}
                className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-all"
                placeholder="5.00"
                min="0.01"
                required
              />
            </div>
          </div>

          {shareCount && pricePerShare && (
            <div className="rounded-xl p-4 border border-primary-blue-opacity-30 bg-primary-blue-opacity-10">
              <div className="flex justify-between items-center">
                <span className="text-white/70 text-sm">Общая сумма размещения:</span>
                <span className="font-bold text-white text-lg">
                  $
                  {(parseFloat(shareCount) * parseFloat(pricePerShare)).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          )}

          <div>
            <label className="block text-white/70 text-sm mb-2 font-medium">
              Описание акций <span className="text-red-400">*</span>
            </label>
            <textarea
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 border border-white-opacity-10 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-all resize-none"
              placeholder="Опишите детали предложения: цель привлечения средств, использование капитала, перспективы развития компании, условия инвестирования..."
              required
            />
            <p className="text-white/40 text-xs mt-1">
              Минимум 100 символов. Рекомендуется указать детальную информацию о компании и целях привлечения инвестиций.
            </p>
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-2 font-medium">
              Документы акций (фото/скан)
            </label>
            <div className="border-2 border-dashed border-white-opacity-20 rounded-xl p-6 bg-white/5 backdrop-blur-sm transition-all hover:border-primary-blue-opacity-50">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center justify-center cursor-pointer"
              >
                <svg
                  className="w-12 h-12 text-white/40 mb-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <span className="text-white/70 text-sm mb-1">
                  Нажмите для загрузки или перетащите файлы сюда
                </span>
                <span className="text-white/40 text-xs">
                  Поддерживаются: JPG, PNG, PDF (макс. 10 МБ каждый)
                </span>
              </label>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg border border-white-opacity-10 bg-white/5"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <svg
                        className="w-5 h-5 text-primary-blue flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <span className="text-white/70 text-sm truncate">{file.name}</span>
                      <span className="text-white/40 text-xs">
                        ({(file.size / 1024 / 1024).toFixed(2)} МБ)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFile(index)}
                      className="ml-3 text-red-400 hover:text-red-300 transition-colors"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="bg-primary-gradient px-6 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
            >
              Опубликовать акции
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default IssueForm;
