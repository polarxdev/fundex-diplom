import { useState } from 'react';
import LoginModal from '../components/LoginModal';
import Header from '../components/Header';
import '@rainbow-me/rainbowkit/styles.css';
import Footer from '../components/Footer';
import HowitworksMap from '../components/HowitworksMap';

const HowitworksPage: React.FC = () => {
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-dark-background text-white">
      <Header setShowLoginModal={setShowLoginModal} />
      <HowitworksMap/>
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
      <Footer />
    </div>
  );
};

export default HowitworksPage;

