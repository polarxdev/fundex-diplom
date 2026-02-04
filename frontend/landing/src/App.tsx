import Header from './components/Header';
import Footer from './components/Footer';
import Welcome from './components/Welcome';
import About from './components/About';
import Roadmap from './components/Roadmap';

function App() {
  return (
    <div className="bg-dark-background min-h-screen">
      <Header />
      <Welcome />
      <About />
      <Roadmap />
      <Footer />
    </div>
  );
}

export default App;