import { useState } from "react";
import LoginModal from "../components/LoginModal";
import Header from "../components/Header";
import "@rainbow-me/rainbowkit/styles.css";
import Footer from "../components/Footer";
import NewsItem from "../components/NewsItem";

const NewsPage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);

  const news = [
    {
      id: 1,
      title: "Токенизация Недвижимости: Первый Объект в Европе Продан через Security-Токены",
      date: "2025-12-19",
      photo: "/news-img.webp",
      article:
        "Объявлена продажа части крупного коммерческого объекта через security-токены на платформе RWA. Юридические аспекты, доступность для розничных инвесторов и потенциал сектора в 2026 году.",
    },
    {
      id: 2,
      title: "DeFi-протокол Phoenix: Новый этап Yield Aggregation",
      date: "2025-11-20",
      photo: "/news-img.webp",
      article:
        'Внедрение модели "Yield Aggregation" в протоколе Phoenix привлекло $1.2 млрд за неделю. Обзор новых функций стейкинга, обеспечения безопасности и потенциал доходности на 2026 год. Эксперты прогнозируют дальнейший рост TVL.',
    },
    {
      id: 3,
      title: "Регулирование Crypto: APAC Вводит Новые Лицензии для Бирж",
      date: "2025-11-28",
      photo: "/news-img.webp",
      article:
        "Азиатско-Тихоокеанский регион ужесточает требования к централизованным криптобиржам. Анализ последствий для институциональных инвесторов и обзор новых KYC/AML стандартов, которые вступят в силу в Q1 2026.",
    },
    {
      id: 4,
      title: "Инвестиции в Метавселенные: Отчет Q4 2025. Фокус на Web3",
      date: "2025-12-05",
      photo: "/news-img.webp",
      article:
        "Крупные венчурные фонды перенаправляют капитал из спекулятивных NFT в инфраструктуру Web3 и игровые блокчейны. Перспективы ROI на 2026 год, связанные с развитием кроссчейн-технологий и VR/AR интеграции.",
    },
    {
      id: 5,
      title: "Ethereum 2.0: Сокращение Выбросов и Влияние на ESG",
      date: "2025-12-12",
      photo: "/news-img.webp",
      article:
        'Как полный переход Ethereum на Proof-of-Stake влияет на экологические рейтинги и привлекает "зеленые" инвестиции. Сравнение энергопотребления с традиционными финансовыми системами и Bitcoin. ',
    },
    {
      id: 6,
      title: "Хакерские атаки: Новые методы защиты Cold Wallets",
      date: "2025-12-26",
      photo: "/news-img.webp",
      article:
        "Обзор последних инцидентов безопасности, связанных с атаками на мосты (bridges) и централизованные хранилища. Рекомендации по использованию мультиподписей и аппаратных ключей для защиты крупных активов.",
    },
    {
      id: 7,
      title: "Влияние Халвинга Bitcoin на Рынок Altcoin: Прогноз Q1 2026",
      date: "2026-01-02",
      photo: "/news-img.webp",
      article:
        "Прогноз аналитиков на первый квартал 2026 года после недавнего халвинга BTC. Изменение доминирования Bitcoin, смещение ликвидности и потенциал роста топовых Layer-1 протоколов.",
    },
    {
      id: 8,
      title: "CBDC: Когда Центральные Банки Запустят Цифровой Рубль и Евро?",
      date: "2026-01-09",
      photo: "/news-img.webp",
      article:
        "Обсуждение преимуществ и рисков государственных цифровых валют (CBDC) для банковской системы. Влияние на частные транзакции, конфиденциальность и возможности трансграничных платежей.",
    },
  ];

  return (
    <div className="min-h-screen bg-dark-background text-white font-sans">
      {/* Используется импортированный Header */}
      <Header setShowLoginModal={setShowLoginModal} />
      <div className="pt-32 relative">
        {/* Улучшенный радиальный градиент для фона */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 10%, rgba(102, 126, 234, 0.15) 0%, transparent 40%)' }} />
        <div className="mx-auto max-w-7xl px-4 py-5 relative">
          
          {/* Заголовок страницы */}
          <div className="text-center mb-10">
            <h2 className="font-extrabold mb-2 text-white text-5xl md:text-6xl">
              Latest <span className="bg-clip-text text-transparent bg-primary-gradient">Insights</span>
            </h2>
            <p className="text-gray/70 text-lg md:text-xl">
              Будьте в курсе ключевых событий в мире Web3, DeFi и крипто-регулирования.
            </p>
          </div>
          
          {/* Сетка новостей */}
          <div className="mb-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Удалена логика isFeatured. Все карточки используют lg:col-span-1 */}
              {news.map((news_item) => {
                return (
                  <div key={news_item.id} className="lg:col-span-1">
                    <NewsItem
                      title={news_item.title}
                      date={news_item.date}
                      photo={news_item.photo}
                      article={news_item.article}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {/* Используется импортированный LoginModal */}
      <LoginModal
        show={showLoginModal}
        onHide={() => setShowLoginModal(false)}
      />
      {/* Используется импортированный Footer */}
      <Footer />
    </div>
  );
};

export default NewsPage;