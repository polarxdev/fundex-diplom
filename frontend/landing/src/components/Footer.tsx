import React from 'react';

const Footer: React.FC = () => {
  const socialLinks = ['Twitter', 'Discord', 'GitHub', 'LinkedIn'];
  const productLinks = ['Features', 'Pricing', 'Roadmap', 'Updates'];
  const companyLinks = ['About', 'Blog', 'Careers', 'Partners'];
  const resourcesLinks = ['Docs', 'API', 'Support', 'Community'];
  const legalLinks = ['Privacy', 'Terms', 'Cookie Policy', 'Licenses'];

  return (
    <footer
      className="bg-background-gradient-reverse text-white py-16 pb-8 border-t border-white-opacity-10"
    >
      <div className="mx-auto max-w-7xl px-4">
        {/* Основная сетка */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 py-5">
          {/* Бренд (lg:col-span-4) */}
          <div className="mb-4 lg:mb-0">
            <div className="flex items-center gap-2 mb-3">
              <span
                className="bg-primary-gradient flex items-center justify-center rounded-[0.75rem] text-white font-black w-10 h-10 text-xl"
              >
                F
              </span>
              <span
                className="bg-primary-gradient bg-clip-text font-bold text-2xl bg-clip-text text-transparent"
              >
                undex
              </span>
            </div>
            <p className="text-white/50 mb-4 leading-relaxed">
              The next generation of crowdfunding and investing.
              Building the future of decentralized finance.
            </p>
            {/* Социальные ссылки */}
            <div className="flex gap-3 flex-wrap">
              {socialLinks.map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-white/50 no-underline font-medium transition-all duration-300 hover:text-white hover:translate-y-[-2px]"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div className="mb-4 lg:mb-0">
            <h5 className="font-bold mb-3">Product</h5>
            <ul className="list-none space-y-2">
              {productLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="block text-white/50 no-underline transition-all duration-300 hover:text-white hover:translate-x-1"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="mb-4 lg:mb-0">
            <h5 className="font-bold mb-3">Company</h5>
            <ul className="list-none space-y-2">
              {companyLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="block text-white/50 no-underline transition-all duration-300 hover:text-white hover:translate-x-1"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="mb-4 lg:mb-0">
            <h5 className="font-bold mb-3">Resources</h5>
            <ul className="list-none space-y-2">
              {resourcesLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="block text-white/50 no-underline transition-all duration-300 hover:text-white hover:translate-x-1"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="mb-4 lg:mb-0">
            <h5 className="font-bold mb-3">Legal</h5>
            <ul className="list-none space-y-2">
              {legalLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="block text-white/50 no-underline transition-all duration-300 hover:text-white hover:translate-x-1"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Нижняя строка с копирайтом */}
        <div className="text-center pt-4 border-t border-white/10">
          <p className="text-white/50 mb-0 text-sm">
            &copy; 2024 Fundex. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;