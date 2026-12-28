import Header from './components/Header';
import Hero from './components/Hero';
import TrustIndicators from './components/TrustIndicators';
import Solutions from './components/Solutions';
import Segments from './components/Segments';
import Support from './components/Support';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return <>
    <Header />
    <main>
      <Hero />
      <TrustIndicators />
      <Solutions />
      <Segments />
      <Support />
      <About />
      <Testimonials />
      <FAQ />
      <CTA />
    </main>
    <Footer />
    <WhatsAppButton />
  </>;
}
