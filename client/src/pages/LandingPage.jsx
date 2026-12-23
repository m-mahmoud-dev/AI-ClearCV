import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import WhatWeCheck from '../components/WhatWeCheck.jsx';
import UploadSection from '../components/UploadSection.jsx';
import Footer from '../components/Footer.jsx';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <WhatWeCheck />
        <UploadSection />
      </main>
      <Footer />
    </div>
  );
}
