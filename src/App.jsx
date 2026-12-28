import { useEffect, useState } from 'react';
import logo from './assets/logo2.png';
import darkLogo from './assets/Logo-tema-escuro.png';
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
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('d2-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('d2-theme', theme);
    } catch {
      // O seletor continua funcionando quando o navegador bloqueia o armazenamento.
    }
  }, [dark]);

  const brandLogo = dark ? darkLogo : logo;
  return <>
    <Header logo={brandLogo} dark={dark} onToggleTheme={() => setDark(!dark)} />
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
    <Footer logo={brandLogo} />
    <WhatsAppButton />
  </>;
}
