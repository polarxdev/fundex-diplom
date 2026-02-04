import React from 'react';

const About: React.FC = () => {
  const features = [
    {
      icon: '🚀',
      title: 'Decentralized Platform',
      description: 'Built on blockchain technology for transparency and security in every transaction.',
    },
    {
      icon: '💡',
      title: 'Smart Contracts',
      description: 'Automated funding processes with trustless smart contract execution.',
    },
    {
      icon: '🌐',
      title: 'Global Access',
      description: 'Connect with investors and creators from around the world without borders.',
    },
    {
      icon: '📊',
      title: 'Real-time Analytics',
      description: 'Track your investments and project progress with comprehensive dashboards.',
    },
    {
      icon: '🔐',
      title: 'Secure & Private',
      description: 'Your data and funds are protected with enterprise-grade security measures.',
    },
    {
      icon: '⚡',
      title: 'Fast Transactions',
      description: 'Instant settlements and low fees powered by cutting-edge blockchain technology.',
    },
  ];

  return (
    <section
      id="about"
      className="text-white py-5 relative overflow-hidden bg-background-gradient-reverse"
    >
      {/* Radial overlay */}
      <div
        className="absolute inset-0 pointer-events-none bg-radial-gradient-about"
      />

      <div className="mx-auto max-w-7xl px-4 relative py-5">
        {/* Заголовок */}
        <div className="text-center mb-5 lg:max-w-2xl mx-auto">
          <span
            className="bg-primary-blue/20 text-light-purple border-2 border border-primary-blue/30 inline-block px-3 py-2 rounded-full font-semibold mb-4 text-sm"
          >
            About Fundex
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Revolutionizing{' '}
            <span
              className="bg-clip-text bg-primary-gradient text-transparent"
            >
              Crowdfunding
            </span>
          </h2>
          <p className="text-xl text-white/50 leading-relaxed">
            Fundex is the next-generation decentralized platform that connects innovative projects
            with investors worldwide. We're building the future of fundraising and investing, making
            it accessible, transparent, and secure for everyone.
          </p>
        </div>

        {/* Сетка фич */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="h-full rounded-2xl p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary-blue-opacity-50 border border-white-opacity-10 bg-white-opacity-05 backdrop-blur-md"
            >
              <div className="mb-3 text-5xl">{feature.icon}</div>
              <h5 className="font-bold mb-3 text-white text-lg">{feature.title}</h5>
              <p className="text-white/50 mb-0 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA-карточка */}
        <div className="mt-5 pt-5 lg:max-w-4xl mx-auto lg:col-span-10">
          <div
            className="bg-primary-gradient-with-opacity rounded-2xl p-4 border border-primary-blue-opacity-30"
          >
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="md:w-2/3">
                <h4 className="font-bold mb-3 text-white text-xl">Ready to transform your project?</h4>
                <p className="text-white/50 mb-0 leading-relaxed">
                  Join thousands of creators and investors who are already using Fundex to bring their ideas to life.
                </p>
              </div>
              <div className="md:w-1/3 text-md-end mt-3 md:mt-0">
                <button
                  className="shadow-[0_4px_15px_rgba(59,130,246,0.4)] bg-primary-gradient w-full px-4 py-3 rounded-xl font-semibold border-0 shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl md:w-auto"
                >
                  Get Started Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;