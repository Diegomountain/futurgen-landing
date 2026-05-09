import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingCTA from './components/ui/FloatingCTA';
import Hero from './components/sections/Hero';
import TrustBar from './components/sections/TrustBar';
import WhatIs from './components/sections/WhatIs';
import Team from './components/sections/Team';
import Services from './components/sections/Services';
import Methodology from './components/sections/Methodology';
import Testimonials from './components/sections/Testimonials';
import FAQ from './components/sections/FAQ';
import BookAppointment from './components/sections/BookAppointment';
import CTAFinal from './components/sections/CTAFinal';

export default function App() {
  return (
    <div className="min-h-screen bg-[#08121C] text-[#e0e3e5] overflow-x-hidden">
      <Navbar />
      <FloatingCTA />
      <main>
        <Hero />
        <TrustBar />
        <WhatIs />
        <Team />
        <Services />
        <Methodology />
        <Testimonials />
        <FAQ />
        <BookAppointment />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
}
