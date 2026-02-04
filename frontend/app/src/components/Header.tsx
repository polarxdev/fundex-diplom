import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  setShowLoginModal: (show: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setShowLoginModal }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useAuth();

  const getActiveClass = (path: string) =>
    location.pathname === path ? "text-white" : "text-white/50";

  const handleLoginClick = () => setShowLoginModal(true);

  const handleLogout = () => {
    auth.logout();
    console.log(auth.role);
    navigate('/dashboard/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-white-opacity-10 px-4 py-4">
      <div className="mx-auto max-w-7xl flex items-center justify-between">
        {/* Логотип */}
        <Link
          to="/dashboard"
          className="flex items-center gap-2 font-bold text-2xl"
        >
          <span className="bg-primary-gradient flex items-center justify-center rounded-[0.75rem] text-white font-black w-10 h-10 text-xl">
            F
          </span>
          <span className="bg-primary-gradient bg-clip-text text-transparent">
            undex
          </span>
        </Link>

        {/* Меню */}
        <div
          className={`lg:flex lg:items-center lg:gap-3 ms-auto`}>
          {/* Ссылки */}
          <Link
            to="/dashboard"
            className={`no-underline px-3 font-medium transition-colors ${getActiveClass(
              "/dashboard"
            )}`}
          >
            Dashboard
          </Link>
          <Link
            to="/howitworks"
            className={`no-underline px-3 font-medium transition-colors ${getActiveClass(
              "/howitworks"
            )}`}
          >
            How it works?
          </Link>
          <Link
            to="/news"
            className={`no-underline px-3 font-medium transition-colors ${getActiveClass(
              "/news"
            )}`}
          >
            News
          </Link>
          {auth.role === "investor" && (
            <Link
              to="/market"
              className={`no-underline px-3 font-medium transition-colors ${getActiveClass(
                "/market"
              )}`}
            >
              Вторичный рынок
            </Link>
          )}
          {auth.role === "investor" && (
            <Link
              to="/investor/profile"
              className={`no-underline px-3 font-medium transition-colors ${getActiveClass(
                "/investor/profile"
              )}`}
            >
              Профиль инвестора
            </Link>
          )}
          {auth.role === "company" && (
            <>
              <Link
                to="/company/profile"
                className={`no-underline px-3 font-medium transition-colors ${getActiveClass(
                  "/company/profile"
                )}`}
              >
                Профиль компании
              </Link>
              {auth.isCompanyVerified && (
                <>
                  <Link
                    to="/company/issue"
                    className={`no-underline px-3 font-medium transition-colors ${getActiveClass(
                      "/company/issue"
                    )}`}
                  >
                    Выложить акции
                  </Link>
                  <Link
                    to="/company/dividends"
                    className={`no-underline px-3 font-medium transition-colors ${getActiveClass(
                      "/company/dividends"
                    )}`}
                  >
                    Дивиденды
                  </Link>
                </>
              )}
            </>
          )}
          {/* Кнопки авторизации */}
          <div className="lg:ms-3 flex items-center gap-2 mt-4 lg:mt-0">
            {auth.role === 'guest' ? (
              <button
                onClick={handleLoginClick}
                className="bg-primary-gradient shadow-[0_4px_10px_#667eea] px-4 py-2 rounded-[0.75rem] font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
              >
                Login
              </button>
            ) : (
              <>
                <ConnectButton accountStatus="avatar" showBalance={false} />
                {auth.role === 'company' && (
                  <button
                    onClick={handleLogout}
                    className="border-2 border-white/40 px-3 py-1 rounded font-semibold border-2 transition-all duration-300 hover:bg-white/10"
                  >
                    Logout
                  </button>
                )}
              </>
            ) }
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
