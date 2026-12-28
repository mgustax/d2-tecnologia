import photo0 from '../assets/0.webp';
import photo1 from '../assets/1.webp';
import photo2 from '../assets/2.webp';
import photo3 from '../assets/3.webp';
import photo4 from '../assets/4.webp';
import photo5 from '../assets/5.webp';
import photo6 from '../assets/6.webp';
import Icon from './Icon';
import './Segments.css';

const segments = [
  ['Supermercados', photo0],
  ['Padarias', photo1],
  ['Restaurantes', photo2],
  ['Pet shops', photo3],
  ['Oficinas', photo4],
  ['Distribuidoras', photo5],
  ['Prestadores de serviços', photo6],
];

export default function Segments() {
  return (
    <section className="section segments" id="segmentos">
      <div className="container">
        <div className="segments__head">
          <div className="section-heading">
            <span className="eyebrow">Para o seu mercado</span>
            <h2>Atendemos diversos segmentos</h2>
            <p>
              Soluções que se adaptam à realidade de cada negócio, com recursos
              específicos para cada operação.
            </p>
          </div>
          <a className="segments__link" href="#contato">
            Encontre a solução ideal <Icon name="arrow" size={18} />
          </a>
        </div>

        <div className="segments__grid">
          {segments.map(([name, image], index) => (
            <article
              key={name}
              className={index === 0 ? 'segment-card segment-card--wide' : 'segment-card'}
            >
              <img src={image} alt="" loading="lazy" />
              <h3>{name}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
