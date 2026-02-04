import React from 'react';

const Welcome: React.FC = () => {
  const handleGetStarted = () => {
    // Добавь логику, например, навигацию
  };

  const handleLearnMore = () => {
    // Добавь логику
  };

  return (
    <section className="text-white relative overflow-hidden pt-24 bg-background-gradient min-h-screen">
      {/* Radial overlay */}
      <div
        className="absolute inset-0 pointer-events-none bg-radial-gradient"
      />

      <div className="mx-auto max-w-7xl px-4 relative">
        <div className="flex items-center min-h-[90vh] flex-col lg:flex-row gap-8">
          {/* Левая колонка: Текст */}
          <div className="lg:w-1/2 py-5 flex flex-col justify-center">
            {/* Бейдж */}
            <span
              className="w-fit text-light-purple border-2 border-primary-blue/30 bg-primary-blue/20 px-3 py-2 rounded-full font-semibold mb-4 text-sm"
            > 
              🚀 Next Generation Platform
            </span>
            {/* Заголовок */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
              Welcome to{' '}
              <span
                className="bg-primary-gradient bg-clip-text text-transparent"
              >
                Fundex
              </span>
            </h1>
            {/* Подзаголовок */}
            <h2 className="text-2xl md:text-3xl font-normal text-white/50 mb-4">
              The next generation of crowdfunding and investing.
            </h2>
            {/* Описание */}
            <p className="text-xl text-white/50 mb-4 leading-relaxed max-w-[550px]">
              Empower your projects with decentralized funding. Connect investors and creators
              in a revolutionary blockchain-based ecosystem that makes investing accessible to everyone.
            </p>
            {/* Кнопки */}
            <div className="flex flex-wrap gap-3 mb-5">
              {/* Основная кнопка */}
              <button
                onClick={handleGetStarted}
                className="bg-primary-gradient shadow-[0_4px_15px_rgba(59,130,246,0.4)] px-4 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-2xl"
              >
                Get Started
              </button>
              {/* Outline кнопка */}
              <button
                onClick={handleLearnMore}
                className="border border-primary-blue/50 px-4 py-3 rounded-xl font-semibold border-2 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-primary-blue-opacity-20 hover:border-primary-blue"
              >
                Learn More
              </button>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div
                  className="bg-primary-gradient bg-clip-text text-5xl font-bold mb-2 leading-none text-transparent"
                >
                  $50M+
                </div>
                <div className="text-white/50 text-sm">Total Raised</div>
              </div>
              <div>
                <div
                  className="bg-primary-gradient text-5xl font-bold mb-2 leading-none bg-clip-text text-transparent"
                >
                  10K+
                </div>
                <div className="text-white/50 text-sm">Active Projects</div>
              </div>
              <div>
                <div
                  className="bg-primary-gradient text-5xl font-bold mb-2 leading-none bg-clip-text text-transparent"
                >
                  100K+
                </div>
                <div className="text-white/50 text-sm">Community</div>
              </div>
            </div>
          </div>

          {/* Правая колонка: Визуалы */}
          <div className="lg:w-1/2 relative h-[600px]">
            {/* Градиентные шары */}
            <div
              className="w-[300px] h-[300px] bg-primary-gradient top-[10%] left-[10%] absolute rounded-full animate-float opacity-60 blur-3xl"
            />
            <div
              className="top-[50%] right-[10%] bg-pink-gradient w-[250px] h-[250px] absolute rounded-full animate-[float_6s_ease-in-out_infinite_2s] opacity-60 blur-3xl"
            />
            <div
              className="w-[200px] h-[200px] bg-cyan-gradient bottom-[10%] left-[30%] absolute rounded-full animate-[float_6s_ease-in-out_infinite_4s] opacity-60 blur-3xl"
            />

            {/* Плавающие карточки */}
            <div
              className="shadow-[0_8px_32px_rgba(0,0,0,0.30)] top-[15%] right-[15%] absolute rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md shadow-2xl animate-floatCard"
            >
              <div className="flex flex-col items-center gap-2 p-0">
                <div className="text-3xl">💎</div>
                <div className="font-semibold text-white text-center text-sm">Smart Investments</div>
              </div>
            </div>
            <div
              className="top-[45%] left-[5%] shadow-[0_8px_32px_rgba(0,0,0,0.30)] absolute rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md shadow-2xl animate-[floatCard_4s_ease-in-out_infinite_1.5s]"
            >
              <div className="flex flex-col items-center gap-2 p-0">
                <div className="text-3xl">⚡</div>
                <div className="font-semibold text-white text-center text-sm">Fast Funding</div>
              </div>
            </div>
            <div
              className="bottom-[20%] right-[25%] shadow-[0_8px_32px_rgba(0,0,0,0.30)] absolute rounded-2xl p-6 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md shadow-2xl animate-[floatCard_4s_ease-in-out_infinite_2.5s]"
            >
              <div className="flex flex-col items-center gap-2 p-0">
                <div className="text-3xl">🔒</div>
                <div className="font-semibold text-white text-center text-sm">Secure Platform</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;