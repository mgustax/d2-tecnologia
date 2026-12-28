import Icon from './Icon';
import './Testimonials.css';

export default function Testimonials() {
  return <section className="section testimonials" aria-labelledby="clientes-title"><div className="container">
    <div className="section-heading section-heading--center"><span className="eyebrow">Parcerias que importam</span><h2 id="clientes-title">Quem cresce com a D2</h2><p>Este espaço está preparado para apresentar histórias e resultados de clientes reais.</p></div>
    <div className="testimonials__placeholder"><span className="testimonials__icon"><Icon name="quote" size={30}/></span><div><strong>Depoimentos em breve</strong><p>Cases, relatos e marcas serão publicados aqui após autorização dos clientes.</p></div><span className="testimonials__line"/></div>
  </div></section>;
}
