import Icon from './Icon';
import mark from '../assets/Avatar-3D.png';
import './About.css';

export default function About() {
  return <section className="section about section--soft" id="sobre"><div className="container about__grid">
    <div className="about__brand"><div className="about__rings"><span/><span/></div><img src={mark} alt="Símbolo da D2 Tecnologia"/><div className="about__years"><strong>20+</strong><span>anos de<br/>experiência</span></div></div>
    <div className="about__content"><span className="eyebrow">Sobre a D2</span><h2>Experiência que entende o seu negócio</h2><p>Há mais de 20 anos, a D2 Tecnologia ajuda empresas a simplificar processos por meio da automação comercial e de sistemas de gestão empresarial.</p><p>Unimos tecnologia, atendimento próximo e suporte contínuo para acompanhar cada cliente desde a implantação até a rotina da operação.</p><div className="about__values"><span><Icon name="check" size={17}/> Clareza nas informações</span><span><Icon name="check" size={17}/> Segurança na operação</span><span><Icon name="check" size={17}/> Parceria de longo prazo</span></div></div>
  </div></section>;
}
