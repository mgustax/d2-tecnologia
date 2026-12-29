import Icon from './Icon';
import './Solutions.css';

const solutions = [
  { icon: 'cart', name: 'E-Trade', tag: 'Gestão', text: 'Gestão empresarial completa para acompanhar sua operação com mais clareza.' },
  { icon: 'register', name: 'PDV', tag: 'Vendas', text: 'Frente de caixa ágil, estável e integrada ao dia a dia do seu negócio.' },
  { icon: 'chef', name: 'Gourmet', tag: 'Food service', text: 'Solução especializada para organizar a rotina de bares e restaurantes.' },
  { icon: 'people', name: 'AquiPede', tag: 'Atendimento', text: 'Mais agilidade no atendimento e integração entre equipe e operação.' },
];

export default function Solutions() {
  return <section className="section solutions" id="solucoes"><div className="container">
    <div className="section-heading"><span className="eyebrow">Nossas soluções</span><h2>Tecnologia para cada etapa do seu negócio</h2><p>Soluções que conectam gestão, atendimento e vendas para sua empresa operar com mais eficiência.</p></div>
    <div className="solutions__grid">
      {solutions.map(({icon,name,tag,text}, i) => <article className={`solution-card ${i===0?'solution-card--featured':''}`} key={name}>
        <div className="solution-card__top"><span className="solution-card__icon"><Icon name={icon} size={27}/></span><small>{tag}</small></div>
        <h3>{name}</h3><p className={i === 0 ? 'solution-card__description' : undefined}>{text}</p><a href="#contato" aria-label={`Conhecer a solução ${name}`}>Conhecer solução <Icon name="arrow" size={17}/></a>
      </article>)}
    </div>
  </div></section>;
}
