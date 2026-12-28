import Icon from './Icon';
import './CTA.css';

export default function CTA() {
  return <section className="cta" id="contato"><div className="container"><div className="cta__box"><div className="cta__rings"/><div><span>Vamos conversar?</span><h2>Transforme a gestão da sua empresa</h2><p>Fale com nossos especialistas e descubra a solução ideal para o seu negócio.</p></div><a className="btn btn--light" href="https://wa.me/558141017004?text=Ol%C3%A1%2C%20gostaria%20de%20conhecer%20as%20solu%C3%A7%C3%B5es%20da%20D2%20Tecnologia." target="_blank" rel="noreferrer">Fale com um especialista <Icon name="arrow" size={18}/></a></div></div></section>;
}
