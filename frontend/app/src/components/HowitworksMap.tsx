const HowitworksMap = () => {
  const milestones = [
    {
      phase: 'Step 1',
      title: 'Company Registration & Verification',
      description: 'The issuing company completes the initial application, submits all required legal documentation, and successfully passes regulatory verification.',
      features: ['Legal Entity Check', 'KYC/AML Compliance', 'Platform Access Granted'],
    },
    {
      phase: 'Step 2',
      title: 'Stock Upload & Configuration',
      description: 'The verified company uploads the details of the equity (shares) they wish to offer, defining the supply, price, and smart contract terms.',
      features: ['Tokenomics Definition', 'Smart Contract Preparation', 'Offering Setup'],
    },
    {
      phase: 'Step 3',
      title: 'Regulatory Stock Verification',
      description: 'The uploaded stock details are verified by the platform and audited by compliance teams to ensure accuracy and readiness for investment.',
      features: ['Valuation Review', 'Compliance Audit', 'Final Offering Approval'],
    },
    {
      phase: 'Step 4',
      title: 'Investor Wallet Connection',
      description: 'The user securely connects their preferred digital wallet (e.g., MetaMask) to the platform to authorize future transactions and receive assets.',
      features: ['Multi-Wallet Support', 'Secure Authentication', 'Fund Deposit Readiness'],
    },
    {
      phase: 'Step 5',
      title: 'Stock Purchase',
      description: 'Users can browse the live offerings and execute a purchase transaction for the company\'s shares using fiat or cryptocurrency from their connected wallet.',
      features: ['One-Click Purchase', 'Transaction Tracking', 'Ownership Record Update'],
    },
    {
      phase: 'Step 6',
      title: 'Monthly Dividend Distribution',
      description: 'Shareholders automatically receive their rightful portion of monthly dividends directly into their linked digital wallets via an automated smart contract payout.',
      features: ['Automated Payouts', 'Detailed Statements', 'Historical Payout Tracking'],
    },
  ];

  const markerClasses = 'bg-primary-blue ring-light-purple/50 text-white';
  const phaseClasses = 'text-light-purple border-primary-blue/50 bg-primary-blue/10';
  
  return (
    <section
      id="roadmap"
      className="bg-gray-900 text-white py-20 relative overflow-hidden font-inter"
    >
      {/* Radial overlay for visual effect. Использует primary-blue */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 10%, rgba(79, 70, 229, 0.1) 0%, transparent 50%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 relative py-10">
        {/* Header */}
        <div className="text-center mb-16 lg:max-w-2xl mx-auto">
          <span
            className="text-light-purple border border-primary-blue/30 inline-block px-4 py-1.5 rounded-full font-semibold mb-4 text-sm bg-primary-blue/10 shadow-lg shadow-primary-blue/5"
          >
            Investment Flow
          </span>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            The{' '}
            <span
              className="bg-clip-text text-transparent bg-gradient-to-r from-light-purple to-primary-blue"
            >
              Equity Journey
            </span>
          </h2>
          <p className="text-xl text-gray-300/70 leading-relaxed">
            From corporate listing to automated dividend payouts, see the 6 essential steps.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="lg:max-w-4xl mx-auto relative">
          {/* Vertical Line (Timeline Spine) */}
          <div
            className="absolute left-6 md:left-8 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-light-purple to-primary-blue opacity-50"
          />

          {milestones.map((milestone, index) => {
            return (
              <div key={index} className="relative pb-16">
                <div className="flex items-start">
                    {/* Circle Marker (The Step Number) */}
                    <div
                        className={`absolute left-6 md:left-8 top-0 flex items-center justify-center font-extrabold text-xl rounded-full w-12 h-12 z-20 transition-all duration-300 ring-4 ring-gray-900 ${markerClasses}`}
                        style={{ transform: 'translateX(-50%)' }}
                    >
                        {index + 1}
                    </div>

                    {/* Content Card */}
                    <div className="ml-16 md:ml-20 flex-grow p-6 rounded-2xl border border-white/10 bg-gray-800/60 backdrop-blur-sm transition-all duration-300 hover:border-primary-blue/50 hover:shadow-xl hover:shadow-primary-blue/10">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                            <h3 className="text-2xl font-semibold text-white mb-2 sm:mb-0">
                                {milestone.title}
                            </h3>
                            <span
                                className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap border-2 ${phaseClasses}`}
                            >
                                {milestone.phase}
                            </span>
                        </div>

                        <p className="text-gray-300/80 mb-4 leading-relaxed">{milestone.description}</p>

                        {/* Features */}
                        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                            {milestone.features.map((feature, fIndex) => (
                                <span
                                    key={fIndex}
                                    // Использует light-purple и primary-blue
                                    className="text-light-purple border border-primary-blue/30 bg-primary-blue/10 px-3 py-1 rounded-full text-xs font-medium"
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
          
          {/* Final Marker (End of Line) */}
          <div
            className="absolute left-6 md:left-8 bottom-0 w-3 h-3 rounded-full bg-gray-600 z-20"
            style={{ transform: 'translateX(-50%)' }}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default HowitworksMap;