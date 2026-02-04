import React from "react";

interface NewsItemProps {
  title: string;
  date: string;
  photo: string;
  article: string;
}

const NewsItem: React.FC<NewsItemProps> = ({
  title,
  date,
  photo,
  article,
}) => {
  const cardClasses = `
    group border border-white-opacity-10 rounded-2xl p-6 transition-all duration-300 h-full flex flex-col
    bg-dark-background-secondary/50 backdrop-blur-sm cursor-pointer
    hover:shadow-lg hover:shadow-primary-blue-opacity-15
    hover:border-primary-blue/70
  `;

  return (
    <div
      className={cardClasses}
      // В реальном приложении здесь будет навигация onClick
    >
      <div className="flex-shrink-0 mb-5 overflow-hidden rounded-xl">
        {/* Обработка ошибок загрузки изображения с помощью placeholder */}
        <img
          src={photo}
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          onError={(e) => { 
            e.currentTarget.onerror = null; 
            // Использование placeholder с цветами из конфига
            e.currentTarget.src = "https://placehold.co/600x200/1a1a2e/A78BFA?text=CRYPTO+NEWS"; 
          }}
        />
      </div>

      <div className="flex justify-between items-center mb-3">
        {/* Использование light-purple из конфига для даты */}
        <span className="text-light-purple text-xs font-semibold uppercase tracking-wider">{date}</span>
      </div>

      <h5 className="font-extrabold mb-3 text-xl leading-snug flex-grow">
        {/* Использование градиента из конфига */}
        <span className="bg-primary-gradient bg-clip-text text-transparent group-hover:opacity-90 transition-opacity duration-300">
          {title}
        </span>
      </h5>
      {/* Использование gray из конфига для статьи */}
      <p className="text-gray/80 text-base line-clamp-3 mb-4">
        {article}
      </p>

      <div className="mt-auto pt-4 border-t border-white-opacity-10">
        {/* Использование primary-blue и light-purple */}
        <span className="text-primary-blue font-semibold text-sm hover:text-light-purple transition duration-200">
          Читать далее &rarr;
        </span>
      </div>
    </div>
  );
};

export default NewsItem;