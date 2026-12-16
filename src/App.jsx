import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Speakers from './components/Speakers';
import Schedule from './components/Schedule';
import Countdown from './components/Countdown';
import Sponsors from './components/Sponsors';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import RegistrationModal from './components/RegistrationModal';

export default function App() {
  const [registerOpen, setRegisterOpen] = useState(false);

  const openRegister = () => setRegisterOpen(true);
  const closeRegister = () => setRegisterOpen(false);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F3EE]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#E62B1E] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar onOpenRegister={openRegister} />

      <main id="main-content">
        <Hero onOpenRegister={openRegister} />
        <About onOpenRegister={openRegister} />
        <Speakers onOpenRegister={openRegister} />
        <Schedule />
        <Countdown onOpenRegister={openRegister} />
        <Sponsors />
        <Gallery />
      </main>

      <Footer onOpenRegister={openRegister} />

      <RegistrationModal isOpen={registerOpen} onClose={closeRegister} />
    </div>
  );
}

