import React, { useState } from 'react';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import CaseStudies from './components/sections/CaseStudies';
import FAQ from './components/sections/FAQ';
import Security from './components/sections/Security';
import FinalCTA from './components/sections/FinalCTA';
import Footer from './components/ui/Footer';
import BookingModal from './components/ui/BookingModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <main className="overflow-hidden">
      <Hero onBookingClick={openModal} />
      <Services onBookingClick={openModal} />
      <CaseStudies />
      <FAQ />
      <Security />
      <FinalCTA onBookingClick={openModal} />
      <Footer />
      <BookingModal isOpen={isModalOpen} onClose={closeModal} />
    </main>
  );
}

export default App;