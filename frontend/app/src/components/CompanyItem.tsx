import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface CompanyItemProps {
  id: number;
  name: string;
  marketCap: string;
  yearsOnMarket: number;
  rating: number;
  onClick?: () => void;
}

const CompanyItem: React.FC<CompanyItemProps> = ({ id, name, marketCap, yearsOnMarket, rating, onClick }) => {
  const navigate = useNavigate();
  const auth = useAuth();
  const getRatingColorClass = (rating: number) => {
    if (rating >= 4.5) return 'text-success-green';
    if (rating >= 3.5) return 'text-primary-blue';
    return 'text-gray';
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    const ratingColorClass = getRatingColorClass(rating);

    return (
      <div className="flex items-center gap-1">
        {[...Array(fullStars)].map((_, i) => (
          <span key={i} className={ratingColorClass}>★</span>
        ))}
        {hasHalfStar && <span className={ratingColorClass}>☆</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={i} className="text-gray">☆</span>
        ))}
        <span className="ms-2 text-white-opacity-70 text-sm">
          {rating.toFixed(1)}
        </span>
      </div>
    );
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/company/${id}`);
    }
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onClick) {
      onClick();
    } else {
      navigate(`/company/${id}`);
    }
  };

  return (
    <div
      className="border-2 border-white/10 h-full rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary-blue-opacity-50 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="flex justify-between items-start mb-3">
        <h5 className="font-bold mb-0 text-white text-lg">{name}</h5>
        {renderStars(rating)}
      </div>
      <div className="mb-3 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-white/50 text-sm">Капитализация</span>
          <span className="font-bold text-white">{marketCap}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-white/50 text-sm">На рынке</span>
          <span className="font-bold text-white">
            {yearsOnMarket} {yearsOnMarket === 1 ? 'год' : yearsOnMarket < 5 ? 'года' : 'лет'}
          </span>
        </div>
      </div>
      {auth.role !== 'company' && (
        <button
          onClick={handleButtonClick}
          className="shadow-[0_4px_10px_#667eea] bg-primary-gradient w-full py-2 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
        >
          {auth.role === 'investor' ? 'Инвестировать' : 'Подробнее'}
        </button>
      )}
      {auth.role === 'company' && (
        <button
          onClick={handleButtonClick}
          className="w-full py-2 rounded-xl font-semibold border border-white-opacity-20 text-white/70 hover:bg-white-opacity-10 transition-all duration-300"
        >
          Подробнее
        </button>
      )}
    </div>
  );
};

export default CompanyItem;