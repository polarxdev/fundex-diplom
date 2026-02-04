import React from 'react';

const Roadmap: React.FC = () => {
  const milestones = [
    {
      phase: 'Q2 2026',
      title: 'Platform Launch',
      status: 'completed',
      description: 'Core platform development and initial release with basic funding features.',
      features: ['Smart contract deployment', 'User authentication', 'Basic project creation'],
    },
    {
      phase: 'Q3 2026',
      title: 'Enhanced Features',
      status: 'in-progress',
      description: 'Advanced features including analytics, reporting, and investor tools.',
      features: ['Real-time analytics', 'Advanced reporting', 'Investor dashboard'],
    },
    {
      phase: 'Q4 2026',
      title: 'Global Expansion',
      status: 'upcoming',
      description: 'Multi-currency support and international compliance features.',
      features: ['Multi-currency support', 'KYC/AML integration', 'International compliance'],
    },
    {
      phase: 'Q1 2027',
      title: 'Mobile App',
      status: 'upcoming',
      description: 'Native mobile applications for iOS and Android platforms.',
      features: ['iOS app launch', 'Android app launch', 'Mobile notifications'],
    },
    {
      phase: 'Q2 2027',
      title: 'DeFi Integration',
      status: 'upcoming',
      description: 'Integration with major DeFi protocols and liquidity pools.',
      features: ['DEX integration', 'Liquidity pools', 'Yield farming'],
    },
    {
      phase: 'Q3 2027',
      title: 'AI-Powered Insights',
      status: 'upcoming',
      description: 'Machine learning algorithms for project evaluation and recommendations.',
      features: ['AI project scoring', 'Predictive analytics', 'Smart recommendations'],
    },
  ];

  const getStatusClasses = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-success-green-opacity-20 border-success-green-opacity-50 text-success-green rounded-full';
      case 'in-progress':
        return 'bg-primary-blue-opacity-20 border-primary-blue-opacity-50 text-primary-blue rounded-full';
      case 'upcoming':
        return 'bg-white-opacity-10 border-white-opacity-20 text-gray rounded-full';
      default:
        return 'bg-white-opacity-10 border-white-opacity-20 text-gray rounded-full';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✓ Completed';
      case 'in-progress':
        return '⟳ In Progress';
      case 'upcoming':
        return '○ Upcoming';
      default:
        return '';
    }
  };

  return (
    <section
      id="roadmap"
      className="bg-background-gradient text-white py-5 relative overflow-hidden"
    >
      {/* Radial overlay */}
      <div
        className="bg-radial-gradient-roadmap absolute inset-0 pointer-events-none"
      />

      <div className="mx-auto max-w-7xl px-4 relative py-5">
        {/* Заголовок */}
        <div className="text-center mb-5 lg:max-w-2xl mx-auto">
          <span
            className="text-light-purple border border-primary-blue/30 inline-block px-3 py-2 rounded-full font-semibold mb-4 text-sm"
          >
            Our Roadmap
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Building the{' '}
            <span
              className="bg-primary-gradient bg-clip-text text-transparent"
            >
              Future
            </span>
          </h2>
          <p className="text-xl text-white/50 leading-relaxed">
            Our journey to revolutionize crowdfunding and investing. Check out what we've accomplished
            and what's coming next.
          </p>
        </div>

        {/* Timeline */}
        <div className="lg:max-w-4xl mx-auto relative">
          {/* Вертикальная линия */}
          <div
            className="bg-primary-gradient-vertical absolute left-8 top-0 bottom-0 w-0.5 opacity-30"
          />

          {milestones.map((milestone, index) => {
            const statusClasses = getStatusClasses(milestone.status);
            const isZigzag = index % 2 === 1; // Для зигзага: нечётные — справа

            return (
              <div key={index} className="relative mb-5">
                <div className="flex flex-col md:flex-row items-start gap-4">
                  {/* Левая колонка: Номер, фаза, статус */}
                  <div className="md:w-1/4 flex items-start">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex items-center justify-center font-bold rounded-full w-16 h-16 z-10 relative ${statusClasses}`}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <span
                          className={`inline-block px-3 py-2 mb-2 text-xs rounded-full ${statusClasses}`}
                        >
                          {milestone.phase}
                        </span>
                        <div className="font-bold text-xl">{milestone.title}</div>
                        <div className={`text-sm mt-1 w-fit p-1 ${statusClasses}`}>
                          {getStatusIcon(milestone.status)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Правая колонка: Описание и фичи */}
                  <div
                    className={`md:w-3/4 p-4 rounded-2xl border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${isZigzag ? 'ml-auto md:ml-auto' : ''}`}
                  >
                    <p className="text-white/50 mb-3 leading-relaxed">{milestone.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {milestone.features.map((feature, fIndex) => (
                        <span
                          key={fIndex}
                          className="text-light-purple border-2 border-primary-blue/30 bg-primary-blue/20 px-3 py-2 rounded-full text-xs inline-block"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;