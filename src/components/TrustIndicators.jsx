import Icon from './Icon';
import './TrustIndicators.css';

const items = [
  ['clock', 'Mais de 20 anos', 'de experiência'],
  ['headset', 'Suporte especializado', 'próximo ao cliente'],
  ['layers', 'Gestão integrada', 'para toda a operação'],
];
export default function TrustIndicators() {
  return <section className="trust" aria-label="Indicadores de credibilidade"><div className="container trust__grid">
    {items.map(([icon, title, text]) => <article className="trust__item" key={title}><span className="trust__icon"><Icon name={icon}/></span><div><strong>{title}</strong><small>{text}</small></div></article>)}
  </div></section>;
}
