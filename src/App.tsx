import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen font-sans flex flex-col">
      <Hero />
      <Services />
      <Gallery />
      <WhyChooseUs />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
