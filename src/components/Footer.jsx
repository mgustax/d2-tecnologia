import logo from '../assets/logo2.jpeg';
import Icon from './Icon';
import './Footer.css';

export default function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer__grid">
      <div className="footer__brand"><a href="#inicio"><img src={logo} alt="D2 Tecnologia"/></a><p>Soluções completas de tecnologia para uma gestão mais simples, segura e eficiente.</p></div>
      <div className="footer__column"><h3>Navegação</h3><a href="#solucoes">Soluções</a><a href="#segmentos">Segmentos</a><a href="#sobre">Sobre nós</a><a href="#faq">Perguntas frequentes</a></div>
      <div className="footer__column"><h3>Atendimento</h3><a href="#suporte">Suporte</a><a href="#contato">Área do parceiro</a><a href="#contato">Solicitar demonstração</a><a href="mailto:atendimento@d2tecnologia.com">Política de privacidade</a></div>
      <div className="footer__column footer__contact"><h3>Fale com a D2</h3><a href="tel:+558141017004"><Icon name="phone" size={18}/>(81) 4101-7004</a><a href="mailto:atendimento@d2tecnologia.com"><Icon name="mail" size={18}/>atendimento@d2tecnologia.com</a><div className="footer__social"><a href="https://wa.me/558141017004" target="_blank" rel="noreferrer" aria-label="WhatsApp da D2 Tecnologia">WA</a><a href="mailto:atendimento@d2tecnologia.com" aria-label="E-mail da D2 Tecnologia">@</a></div></div>
    </div>
    <div className="footer__bottom"><span>© {new Date().getFullYear()} D2 Tecnologia. Todos os direitos reservados.</span><span>Gestão que conecta. Suporte que aproxima.</span></div>
  </div></footer>;
}
