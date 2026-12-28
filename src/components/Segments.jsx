import Icon from './Icon';
import './Segments.css';

const segments = [
  ['Supermercados','https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=900&q=82'],
  ['Padarias','https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=82'],
  ['Restaurantes','https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=82'],
  ['Pet shops','https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=82'],
  ['Oficinas','https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=82'],
  ['Distribuidoras','https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=82'],
  ['Prestadores de serviços','https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=82'],
];

export default function Segments() {
  return <section className="section segments" id="segmentos"><div className="container">
    <div className="segments__head"><div className="section-heading"><span className="eyebrow">Para o seu mercado</span><h2>Atendemos diversos segmentos</h2><p>Soluções que se adaptam à realidade de cada negócio, com recursos específicos para cada operação.</p></div><a className="segments__link" href="#contato">Encontre a solução ideal <Icon name="arrow" size={18}/></a></div>
    <div className="segments__grid">
      {segments.map(([name,image],i)=><article className={`segment-card ${i===0?'segment-card--wide':''}`} key={name}><img src={image} alt={`${name} atendidos pela D2 Tecnologia`} loading="lazy"/><div><span>0{i+1}</span><h3>{name}</h3><Icon name="arrow"/></div></article>)}
    </div>
  </div></section>;
}
