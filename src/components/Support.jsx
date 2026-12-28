import Icon from './Icon';
import './Support.css';

const benefits = ['Atendimento personalizado','Suporte especializado','Implantação de sistemas','Treinamento dos usuários','Acompanhamento dos clientes'];
export default function Support() {
  return <section className="section support" id="suporte"><div className="container support__grid">
    <div className="support__media"><img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=84" alt="Equipe de suporte em atendimento" loading="lazy"/><div className="support__badge"><Icon name="headset"/><span><strong>Suporte próximo</strong><small>do início ao dia a dia</small></span></div></div>
    <div className="support__content"><span className="eyebrow">Pessoas e tecnologia</span><h2>Tecnologia com suporte de verdade</h2><p>Uma equipe próxima, qualificada e pronta para ajudar sua empresa a manter a operação sempre em movimento.</p><ul>{benefits.map(item=><li key={item}><span><Icon name="check" size={16}/></span>{item}</li>)}</ul><a className="btn btn--primary" href="#contato">Conheça nosso suporte <Icon name="arrow" size={18}/></a></div>
  </div></section>;
}
