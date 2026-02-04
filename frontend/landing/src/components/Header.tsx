import React from 'react';

const Header: React.FC = () => {
  const handleLaunchClick = () => {
    window.location.href = 'http://localhost:3001/dashboard';
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-white-opacity-10 px-4 py-4"
      >
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        {/* Логотип */}
        <a href="#" className="flex items-center gap-2 font-bold text-2xl">
          <span
            className=" bg-primary-gradient flex items-center justify-center rounded-[0.75rem] text-white font-black w-10 h-10 text-xl"
          >
            F
          </span>
          <span
            className="bg-clip-text bg-primary-gradient text-transparent" 
          >
            undex
          </span>
        </a>

        {/* Навигация */}
        <div className="hidden lg:flex items-center gap-3 ms-auto">
          <a
            href="#about"
            className="text-white/50 no-underline px-3 font-medium hover:text-white transition-colors"
          >
            About
          </a>
          <a
            href="#docs"
            className="text-white/50 no-underline px-3 font-medium hover:text-white transition-colors"
          >
            Docs
          </a>
          <a
            href="#roadmap"
            className="text-white/50 no-underline px-3 font-medium hover:text-white transition-colors"
          >
            Roadmap
          </a>
          {/* Кнопка Launch App */}
          <button
            onClick={handleLaunchClick}
            className="shadow-[0_4px_15px_rgba(59,130,246,0.4)] bg-primary-gradient text-white/90 ml-3 px-4 py-2 rounded-[0.75rem] font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl"
          >
            Launch App
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;